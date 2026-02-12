// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/metatx/ERC2771Context.sol";

/// @title Social Trivia Streak Badge
/// @notice Simple ERC721 for streak badges, designed for use on Base.
/// @dev Uses a fixed mint fee (~$0.05 in ETH terms, tune as needed) and is compatible with ERC-2771 trusted forwarders
///      so mints can also be sponsored via a Paymaster.
contract StreakBadge is Ownable, ERC721URIStorage, ERC2771Context {
    uint256 public constant MINT_FEE = 0.00002 ether; // ~ $0.05 depending on ETH price

    uint256 public nextTokenId;
    string public baseTokenURI;

    event BadgeMinted(address indexed to, uint256 indexed tokenId, uint32 streakDays);

    mapping(uint256 => uint32) public streakForToken;

    constructor(address trustedForwarder, string memory baseURI)
        ERC721("Social Trivia Streak Badge", "STREAK")
        ERC2771Context(trustedForwarder)
    {
        baseTokenURI = baseURI;
    }

    function mintBadge(uint32 streakDays) external payable {
        require(msg.value >= MINT_FEE, "Insufficient mint fee");
        require(streakDays > 0, "Invalid streak");

        uint256 tokenId = ++nextTokenId;
        address player = _msgSender();

        _safeMint(player, tokenId);
        streakForToken[tokenId] = streakDays;

        emit BadgeMinted(player, tokenId, streakDays);
    }

    function _baseURI() internal view override returns (string memory) {
        return baseTokenURI;
    }

    function setBaseURI(string calldata uri) external onlyOwner {
        baseTokenURI = uri;
    }

    function withdraw(address payable to) external onlyOwner {
        require(to != address(0), "Invalid recipient");
        to.transfer(address(this).balance);
    }

    // ---- ERC2771 overrides ----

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

