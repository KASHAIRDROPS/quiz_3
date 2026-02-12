// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/metatx/ERC2771Context.sol";

/// @title Social Trivia Quiz Leaderboard
/// @notice Stores best scores for the Social Trivia Quiz game on Base.
/// @dev Designed to work with a trusted forwarder so submissions can be gasless
///      using Base Paymaster (ERC-4337) or any ERC-2771 compatible relayer.
contract SocialTriviaLeaderboard is Ownable, ERC2771Context {
    struct Score {
        uint8 bestScore; // 0-5 for a 5-question quiz
        uint64 lastUpdated;
        uint32 plays;
        uint256 fid; // Farcaster ID associated with this player
        uint32 referralPoints; // bonus points earned from successful referrals
        uint32 currentStreak; // current daily streak length
        uint64 lastPlayDay; // last day index the user played
    }

    struct LeaderboardEntry {
        address player;
        uint256 fid;
        uint8 score;
        uint64 timestamp;
    }

    // Per-address stats (includes fid linkage and referral points)
    mapping(address => Score) public scores;

    // Referral points tracked by referrer FID for easy lookup
    mapping(uint256 => uint32) public referralPointsByFid;

    // Fixed-size top leaderboard (up to 100 entries)
    uint256 public constant MAX_ENTRIES = 100;
    LeaderboardEntry[MAX_ENTRIES] public topEntries;

    // Day index used for automatic daily leaderboard resets
    uint64 public currentDay;

    event ScoreSubmitted(address indexed player, uint256 indexed fid, uint8 score, uint64 timestamp);

    constructor(address trustedForwarder) ERC2771Context(trustedForwarder) {}

    /// @notice Submit a quiz score along with the user's Farcaster FID.
    /// @dev Intended to be called via a trusted forwarder for gasless UX using a Paymaster.
    /// @param score The number of correct answers (0-5).
    /// @param fid The user's Farcaster ID.
    /// @param referrerFid Optional Farcaster ID of the referrer to reward.
    function submitScore(uint8 score, uint256 fid, uint256 referrerFid) external {
        require(score <= 5, "Invalid score");

        address player = _msgSender();
        Score storage existing = scores[player];

        uint64 day = uint64(block.timestamp / 1 days);
        _maybeRotateLeaderboard(day);

        if (score > existing.bestScore) {
            existing.bestScore = score;
        }

        existing.plays += 1;
        existing.fid = fid;
        existing.lastUpdated = uint64(block.timestamp);

        // Update streak based on day played
        if (existing.lastPlayDay == 0) {
            existing.currentStreak = 1;
        } else if (day == existing.lastPlayDay) {
            // same day, streak unchanged
        } else if (day == existing.lastPlayDay + 1) {
            existing.currentStreak += 1;
        } else {
            existing.currentStreak = 1;
        }
        existing.lastPlayDay = day;

        // Reward referrer if provided and not self-referral
        if (referrerFid != 0 && referrerFid != fid) {
            existing.referralPoints += 1;
            referralPointsByFid[referrerFid] += 1;
        }

        uint64 ts = existing.lastUpdated;
        _updateLeaderboard(player, fid, score, ts);

        emit ScoreSubmitted(player, fid, score, ts);
    }

    /// @notice Returns the current top leaderboard entries.
    /// @dev Empty slots will have player = address(0) and score = 0.
    function getTopEntries() external view returns (LeaderboardEntry[MAX_ENTRIES] memory) {
        return topEntries;
    }

    function _updateLeaderboard(address player, uint256 fid, uint8 score, uint64 ts) internal {
        // Find if player already exists in leaderboard or track worst entry
        uint8 worstIndex = 0;
        uint8 worstScore = type(uint8).max;
        bool found;

        for (uint8 i = 0; i < MAX_ENTRIES; i++) {
            LeaderboardEntry memory entry = topEntries[i];
            if (entry.player == player && entry.fid == fid) {
                // Update existing entry if improved or newer
                if (score > entry.score || (score == entry.score && ts > entry.timestamp)) {
                    topEntries[i] = LeaderboardEntry(player, fid, score, ts);
                }
                found = true;
                break;
            }

            if (entry.player == address(0) && worstScore == type(uint8).max) {
                // Empty slot, treat as worst
                worstIndex = i;
                worstScore = 0;
            } else if (entry.score < worstScore) {
                worstScore = entry.score;
                worstIndex = i;
            }
        }

        if (found) {
          return;
        }

        // If leaderboard not full, or new score is better than worst, insert/replace
        if (topEntries[worstIndex].player == address(0) || score > topEntries[worstIndex].score) {
            topEntries[worstIndex] = LeaderboardEntry(player, fid, score, ts);
        }
    }

    function _maybeRotateLeaderboard(uint64 day) internal {
        if (day == currentDay) {
            return;
        }
        currentDay = day;
        // reset daily leaderboard
        for (uint256 i = 0; i < MAX_ENTRIES; i++) {
            topEntries[i] = LeaderboardEntry(address(0), 0, 0, 0);
        }
    }

    // ---- Admin ----

    /// @notice Update the trusted forwarder used for gasless submissions.
    function setTrustedForwarder(address forwarder) external onlyOwner {
        _setTrustedForwarder(forwarder);
    }

    // ---- Internal overrides for ERC2771Context ----

    function _msgSender()
        internal
        view
        override(Context, ERC2771Context)
        returns (address sender)
    {
        sender = ERC2771Context._msgSender();
    }

    function _msgData()
        internal
        view
        override(Context, ERC2771Context)
        returns (bytes calldata)
    {
        return ERC2771Context._msgData();
    }
}

