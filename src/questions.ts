export type Question = {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  difficulty?: "easy" | "medium" | "hard";
  topic?: "defi" | "nft" | "l1" | "l2" | "security" | "general";
};

// NOTE: This is a starter pool of >50 questions.
// You can extend or tune these as needed, or fetch them from onchain storage.
export const QUESTION_POOL: Question[] = [
  {
    id: 1,
    question: "What does DeFi stand for?",
    options: ["Decentralized Finance", "Defined Fiat", "Deferred Finance", "Digital Fidelity"],
    correctIndex: 0,
    difficulty: "easy",
    topic: "defi"
  },
  {
    id: 2,
    question: "Which base layer does the Base network settle to?",
    options: ["Solana", "Ethereum", "Bitcoin", "Polkadot"],
    correctIndex: 1,
    difficulty: "easy",
    topic: "l2"
  },
  {
    id: 3,
    question: "Which of these best describes an NFT?",
    options: ["Interchangeable token", "Unique digital asset", "Fiat-backed token", "Native gas token"],
    correctIndex: 1,
    difficulty: "easy",
    topic: "nft"
  },
  {
    id: 4,
    question: "What is gas on Ethereum or Base?",
    options: ["Block size", "Transaction fee", "Block time", "Validator reward only"],
    correctIndex: 1,
    difficulty: "easy",
    topic: "general"
  },
  {
    id: 5,
    question: "Which token standard is most associated with NFTs?",
    options: ["ERC-20", "ERC-721", "ERC-4626", "ERC-1363"],
    correctIndex: 1,
    difficulty: "easy",
    topic: "nft"
  },
  {
    id: 6,
    question: "What is a Layer 2 (L2) network like Base primarily used for?",
    options: [
      "Off-chain backups",
      "Scaling transactions while inheriting security from a Layer 1",
      "Mining new BTC",
      "Centralized exchange trading"
    ],
    correctIndex: 1,
    difficulty: "medium",
    topic: "l2"
  },
  {
    id: 7,
    question: "What does TVL stand for in DeFi?",
    options: ["Total Value Locked", "Token Volume Level", "Trusted Validator Limit", "Trade Volume Listed"],
    correctIndex: 0,
    difficulty: "medium",
    topic: "defi"
  },
  {
    id: 8,
    question: "Which of the following is a risk specific to DeFi protocols?",
    options: ["Smart contract bugs", "Printer malfunction", "Physical warehouse fire", "Government bond default"],
    correctIndex: 0,
    difficulty: "medium",
    topic: "security"
  },
  {
    id: 9,
    question: "What is a stablecoin?",
    options: [
      "A coin that never moves",
      "A token designed to track a reference asset like USD",
      "A token only used in gaming",
      "A token with fixed supply only"
    ],
    correctIndex: 1,
    difficulty: "easy",
    topic: "defi"
  },
  {
    id: 10,
    question: "What is the primary purpose of a multisig wallet?",
    options: [
      "Solo trading",
      "Require multiple approvals for transactions",
      "Reduce transaction fees",
      "Mint new tokens"
    ],
    correctIndex: 1,
    difficulty: "medium",
    topic: "security"
  },
  {
    id: 11,
    question: "Which standard introduces account abstraction features like smart accounts?",
    options: ["ERC-20", "ERC-4337", "ERC-1155", "ERC-6909"],
    correctIndex: 1,
    difficulty: "medium",
    topic: "general"
  },
  {
    id: 12,
    question: "What is an AMM in DeFi?",
    options: [
      "Automatic Mining Machine",
      "Automated Market Maker",
      "Asset Management Module",
      "Anonymous Messaging Mechanism"
    ],
    correctIndex: 1,
    difficulty: "easy",
    topic: "defi"
  },
  {
    id: 13,
    question: "Impermanent loss occurs when you:",
    options: [
      "Forget your seed phrase",
      "Provide liquidity and asset prices diverge compared to holding",
      "Send to the wrong address",
      "Lose access to an NFT"
    ],
    correctIndex: 1,
    difficulty: "hard",
    topic: "defi"
  },
  {
    id: 14,
    question: "Which of the following is a common NFT metadata field?",
    options: ["Block gas limit", "TokenURI", "Nonce", "Base fee"],
    correctIndex: 1,
    difficulty: "medium",
    topic: "nft"
  },
  {
    id: 15,
    question: "What does 'non-custodial' mean in the context of wallets?",
    options: [
      "A bank holds your keys",
      "You control your own private keys",
      "No one controls any keys",
      "Only exchanges can use it"
    ],
    correctIndex: 1,
    difficulty: "easy",
    topic: "security"
  },
  {
    id: 16,
    question: "Rug pulls are best described as:",
    options: [
      "Sudden fee reductions",
      "Project founders draining liquidity or funds and abandoning the project",
      "Network upgrades",
      "A type of NFT mint"
    ],
    correctIndex: 1,
    difficulty: "medium",
    topic: "security"
  },
  {
    id: 17,
    question: "Which phrase should you NEVER share with anyone?",
    options: ["Public address", "Transaction hash", "Seed phrase", "ENS name"],
    correctIndex: 2,
    difficulty: "easy",
    topic: "security"
  },
  {
    id: 18,
    question: "What is 'bridging' in crypto?",
    options: [
      "Building new L1s",
      "Moving assets between different chains or rollups",
      "Minting NFTs",
      "Staking for yield"
    ],
    correctIndex: 1,
    difficulty: "easy",
    topic: "general"
  },
  {
    id: 19,
    question: "What is a DAO?",
    options: [
      "Decentralized Autonomous Organization",
      "Digital Asset Operator",
      "Data Access Oracle",
      "Decentralized Asset Offering"
    ],
    correctIndex: 0,
    difficulty: "easy",
    topic: "general"
  },
  {
    id: 20,
    question: "Which layer of the stack does an L2 like Base mostly optimize?",
    options: ["Consensus", "Execution / scaling", "Networking only", "Storage only"],
    correctIndex: 1,
    difficulty: "medium",
    topic: "l2"
  },
  {
    id: 21,
    question: "Which token typically pays for gas on Base?",
    options: ["USDC", "ETH bridged to Base", "BTC", "Any ERC-20"],
    correctIndex: 1,
    difficulty: "easy",
    topic: "l2"
  },
  {
    id: 22,
    question: "What is a 'mint' in the context of NFTs?",
    options: [
      "Burning a token",
      "Creating or issuing a new NFT",
      "Listing an NFT for sale",
      "Changing NFT metadata"
    ],
    correctIndex: 1,
    difficulty: "easy",
    topic: "nft"
  },
  {
    id: 23,
    question: "What is an oracle in DeFi?",
    options: [
      "A wallet type",
      "A price or data feed from off-chain to on-chain",
      "A mining algorithm",
      "A cross-chain bridge"
    ],
    correctIndex: 1,
    difficulty: "medium",
    topic: "defi"
  },
  {
    id: 24,
    question: "Which of the following reduces UX friction for new users?",
    options: [
      "High gas fees",
      "Complex seed phrase setups only",
      "Gasless transactions with a paymaster",
      "Requiring 100+ confirmations"
    ],
    correctIndex: 2,
    difficulty: "easy",
    topic: "general"
  },
  {
    id: 25,
    question: "What is ERC-20 primarily used to define?",
    options: ["Fungible tokens", "NFT royalties", "Account abstraction", "Rollup bridges"],
    correctIndex: 0,
    difficulty: "easy",
    topic: "general"
  },
  {
    id: 26,
    question: "Which is a common strategy to earn yield in DeFi?",
    options: ["Providing liquidity", "Sending funds to a burn address", "Forgetting your keys", "Exporting CSVs"],
    correctIndex: 0,
    difficulty: "easy",
    topic: "defi"
  },
  {
    id: 27,
    question: "What does an audit in web3 typically review?",
    options: ["Smart contract code and security", "Office layout", "Hardware inventory", "Marketing plans"],
    correctIndex: 0,
    difficulty: "medium",
    topic: "security"
  },
  {
    id: 28,
    question: "What is slippage in a DEX trade?",
    options: [
      "The time to finality",
      "Difference between expected and executed price",
      "Network congestion",
      "Increase in gas price"
    ],
    correctIndex: 1,
    difficulty: "medium",
    topic: "defi"
  },
  {
    id: 29,
    question: "Which best describes 'Layer 1'?",
    options: [
      "A scaling solution built on another chain",
      "A base blockchain like Ethereum",
      "A centralized database",
      "An NFT marketplace"
    ],
    correctIndex: 1,
    difficulty: "easy",
    topic: "l1"
  },
  {
    id: 30,
    question: "What is a 'rollup' in Ethereum scalability?",
    options: [
      "A wallet backup file",
      "A design pattern for NFTs",
      "A system that executes transactions off-chain but posts data to L1",
      "A new consensus algorithm"
    ],
    correctIndex: 2,
    difficulty: "medium",
    topic: "l2"
  },
  {
    id: 31,
    question: "What is ENS commonly used for?",
    options: ["Private keys", "Readable names for addresses", "IPFS pinning", "Gasless payments"],
    correctIndex: 1,
    difficulty: "easy",
    topic: "general"
  },
  {
    id: 32,
    question: "What is a 'smart contract'?",
    options: [
      "A legal document",
      "Self-executing code on a blockchain",
      "A custodial wallet",
      "A new consensus protocol"
    ],
    correctIndex: 1,
    difficulty: "easy",
    topic: "general"
  },
  {
    id: 33,
    question: "Which of these is a sign of a potential phishing site?",
    options: [
      "Official domain and SSL",
      "Typos in domain and urging you to connect wallet quickly",
      "Verified links from project docs",
      "Consistent branding"
    ],
    correctIndex: 1,
    difficulty: "medium",
    topic: "security"
  },
  {
    id: 34,
    question: "What is 'staking' typically used for?",
    options: [
      "Backing a chain’s consensus and earning rewards",
      "Minting NFTs",
      "Burning tokens",
      "Requesting refunds"
    ],
    correctIndex: 0,
    difficulty: "easy",
    topic: "general"
  },
  {
    id: 35,
    question: "Which best describes a 'DEX'?",
    options: [
      "Decentralized exchange",
      "Digital export",
      "Developer experience",
      "Distributed email exchange"
    ],
    correctIndex: 0,
    difficulty: "easy",
    topic: "defi"
  },
  {
    id: 36,
    question: "What is 'liquid staking'?",
    options: [
      "Staking only stablecoins",
      "Receiving a liquid token that represents staked assets",
      "Withdrawing all staked assets",
      "Staking NFTs"
    ],
    correctIndex: 1,
    difficulty: "medium",
    topic: "defi"
  },
  {
    id: 37,
    question: "Which of the following is a gas optimization technique in Solidity?",
    options: [
      "Using larger data types than needed",
      "Packing storage variables efficiently",
      "Using loops unnecessarily",
      "Reverting often"
    ],
    correctIndex: 1,
    difficulty: "hard",
    topic: "security"
  },
  {
    id: 38,
    question: "What is the role of a 'sequencer' in many rollups?",
    options: [
      "Mine new ETH",
      "Order and bundle L2 transactions",
      "Provide price feeds",
      "Manage NFT royalties"
    ],
    correctIndex: 1,
    difficulty: "hard",
    topic: "l2"
  },
  {
    id: 39,
    question: "Which best practice helps protect against replay attacks across chains?",
    options: [
      "Ignoring chain IDs",
      "Using EIP-155 chain IDs in signatures",
      "Only using testnets",
      "Disabling signatures"
    ],
    correctIndex: 1,
    difficulty: "hard",
    topic: "security"
  },
  {
    id: 40,
    question: "In an NFT collection, what is 'rarity'?",
    options: [
      "Gas price",
      "How uncommon certain traits are compared to others",
      "File size on IPFS",
      "Mint price"
    ],
    correctIndex: 1,
    difficulty: "medium",
    topic: "nft"
  },
  {
    id: 41,
    question: "What is 'metadata freeze' for NFTs?",
    options: [
      "Disabling transfers",
      "Preventing further changes to NFT metadata",
      "Removing files from IPFS",
      "Burning NFTs"
    ],
    correctIndex: 1,
    difficulty: "medium",
    topic: "nft"
  },
  {
    id: 42,
    question: "What is 'gasless' UX usually powered by?",
    options: [
      "Users never signing anything",
      "Relayers or paymasters sponsoring transaction fees",
      "Turning gas price to zero on-chain",
      "L1 miners"
    ],
    correctIndex: 1,
    difficulty: "easy",
    topic: "general"
  },
  {
    id: 43,
    question: "Why might a project choose Base for deployment?",
    options: [
      "No connection to Ethereum",
      "High throughput, low fees, and Ethereum security via Optimism stack",
      "Only for NFTs",
      "Only for centralized apps"
    ],
    correctIndex: 1,
    difficulty: "medium",
    topic: "l2"
  },
  {
    id: 44,
    question: "What is 'LTV' in DeFi lending?",
    options: ["Loan-to-Value ratio", "Long-term volatility", "Liquidity-to-Volume", "Last trade value"],
    correctIndex: 0,
    difficulty: "medium",
    topic: "defi"
  },
  {
    id: 45,
    question: "What happens in a 'liquidation' event on a DeFi lending protocol?",
    options: [
      "User repays early",
      "Collateral is sold because health factor fell too low",
      "Protocol pauses",
      "Gas price spikes"
    ],
    correctIndex: 1,
    difficulty: "medium",
    topic: "defi"
  },
  {
    id: 46,
    question: "What does 'non-upgradeable' smart contract mean?",
    options: [
      "Owner can always change logic",
      "Contract logic is immutable once deployed",
      "Gas price is fixed",
      "Tokens can’t be transferred"
    ],
    correctIndex: 1,
    difficulty: "medium",
    topic: "security"
  },
  {
    id: 47,
    question: "What is a 'merkle tree' used for in web3?",
    options: [
      "Wallet UI layout",
      "Efficient proofs of inclusion for data like airdrops",
      "Gas refunds",
      "Time stamping"
    ],
    correctIndex: 1,
    difficulty: "hard",
    topic: "general"
  },
  {
    id: 48,
    question: "What is the benefit of open-source smart contracts?",
    options: [
      "No one can verify logic",
      "Community can audit and verify behavior",
      "Only one person can see code",
      "Gas is free"
    ],
    correctIndex: 1,
    difficulty: "easy",
    topic: "general"
  },
  {
    id: 49,
    question: "What is a 'vault' in DeFi?",
    options: [
      "A bank account",
      "A smart contract that automates yield strategies for deposited assets",
      "A mining machine",
      "A centralized cold wallet only"
    ],
    correctIndex: 1,
    difficulty: "medium",
    topic: "defi"
  },
  {
    id: 50,
    question: "What is 'flash loan' in DeFi?",
    options: [
      "Long-term loan",
      "Loan that must be borrowed and repaid within one transaction",
      "Loan only for NFTs",
      "Loan that never settles"
    ],
    correctIndex: 1,
    difficulty: "hard",
    topic: "defi"
  },
  {
    id: 51,
    question: "Which describes a 'whitelist' in NFT mints?",
    options: [
      "Blacklisted users",
      "Addresses pre-approved to mint before the public sale",
      "List of banned tokens",
      "Database backup"
    ],
    correctIndex: 1,
    difficulty: "easy",
    topic: "nft"
  },
  {
    id: 52,
    question: "What is a 'floor price' in an NFT collection?",
    options: [
      "Average sale price",
      "Lowest listing price among all NFTs in the collection",
      "Highest sale price",
      "Mint price"
    ],
    correctIndex: 1,
    difficulty: "easy",
    topic: "nft"
  },
  {
    id: 53,
    question: "What is 'gas war' in popular mints?",
    options: [
      "Users underbidding",
      "Users bidding up gas to be included faster in blocks",
      "Gas price locked to zero",
      "Only one user minting"
    ],
    correctIndex: 1,
    difficulty: "medium",
    topic: "general"
  }
];

export type QuizTheme = "all" | "base-ecosystem" | "defi" | "nft";

export function getRandomQuizQuestions(count: number, theme: QuizTheme = "all"): Question[] {
  let pool = QUESTION_POOL;

  if (theme === "base-ecosystem") {
    pool = QUESTION_POOL.filter((q) => q.topic === "l2" || q.topic === "general");
  } else if (theme === "defi") {
    pool = QUESTION_POOL.filter((q) => q.topic === "defi");
  } else if (theme === "nft") {
    pool = QUESTION_POOL.filter((q) => q.topic === "nft");
  }

  if (pool.length <= count) {
    return [...pool];
  }

  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, count);
}

