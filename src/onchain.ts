import { createPublicClient, createWalletClient, custom, http } from "viem";
import { base, baseSepolia } from "wagmi/chains";

// ABI for the SocialTriviaLeaderboard contract
export const SOCIAL_TRIVIA_LEADERBOARD_ABI = [
  {
    type: "function",
    stateMutability: "nonpayable",
    name: "submitScore",
    inputs: [
      { name: "score", internalType: "uint8", type: "uint8" },
      { name: "fid", internalType: "uint256", type: "uint256" },
      { name: "referrerFid", internalType: "uint256", type: "uint256" }
    ],
    outputs: []
  },
  {
    type: "function",
    stateMutability: "view",
    name: "getTopEntries",
    inputs: [],
    outputs: [
      {
        internalType: "struct SocialTriviaLeaderboard.LeaderboardEntry[100]",
        type: "tuple[100]",
        name: "",
        components: [
          { name: "player", internalType: "address", type: "address" },
          { name: "fid", internalType: "uint256", type: "uint256" },
          { name: "score", internalType: "uint8", type: "uint8" },
          { name: "timestamp", internalType: "uint64", type: "uint64" }
        ]
      }
    ]
  }
] as const;

const envLeaderboardAddress = import.meta.env.VITE_LEADERBOARD_ADDRESS as `0x${string}` | undefined;

export const IS_LEADERBOARD_CONFIGURED = Boolean(envLeaderboardAddress);

export const LEADERBOARD_CONTRACT_ADDRESS =
  envLeaderboardAddress ?? ("0xYourLeaderboardOnBase" as `0x${string}`);

// Public client for reading leaderboard over RPC
export const publicClient = createPublicClient({
  chain: baseSepolia, // switch to `base` for mainnet
  transport: http()
});

// Wallet client for writes (can be replaced with a smart account client wired to a Paymaster)
export const getWalletClient = () => {
  if (typeof window === "undefined" || !window.ethereum) return null;
  return createWalletClient({
    chain: baseSepolia, // switch to `base` for mainnet
    transport: custom(window.ethereum)
  });
};

