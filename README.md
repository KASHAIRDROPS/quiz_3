# Social Trivia Quiz (Base Mini App)

**Social Trivia Quiz** is a 5-question web3 trivia game (DeFi, NFTs, blockchain) that:

- Lets users play a quick quiz and get a score
- Submits scores onchain to a leaderboard on **Base**
- Is designed for **gasless submissions** using Base Paymaster + a trusted forwarder
- Integrates **Farcaster auth** and sharing via casts
- Can be embedded as a **Base Mini App** inside the Base App

## Stack

- Frontend: React + TypeScript + Vite
- Wallet / chain: `wagmi` + `viem` pointed at Base / Base Sepolia
- Smart contract: `SocialTriviaLeaderboard.sol` (ERC-2771 compatible, for gasless submissions)
- Farcaster auth: **Sign in with Neynar (SIWN)** and compose casts via `https://warpcast.com/~/compose`

## Running the frontend

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

## Deploying the leaderboard contract

1. Install OpenZeppelin contracts and a deploy tool of your choice (e.g. Hardhat or Foundry).
2. Deploy `contracts/SocialTriviaLeaderboard.sol` to **Base Sepolia**, then to **Base mainnet**.
3. Pass a **trusted forwarder** address into the constructor – this should be the ERC-2771 forwarder that your
   gasless infra (Base Paymaster / ERC-4337 stack) uses.
4. Copy the deployed contract address into `LEADERBOARD_CONTRACT_ADDRESS` in `src/components/Results.tsx`.

Once deployed and allowlisted in your Paymaster config, score submissions can be fully sponsored.

## Gasless submissions with Base Paymaster (high level)

This app is built so that:

- The contract uses `ERC2771Context`, so `_msgSender()` correctly resolves to the user even when a forwarder sends
  the transaction.
- You configure a **Paymaster** (via Coinbase Developer Platform) to sponsor `submitScore(uint8)` calls on
  `SocialTriviaLeaderboard`.
- Users sign and submit using a smart account / ERC-4337 client configured with the Paymaster RPC. From the
  frontend’s perspective, the write call looks like a normal `writeContract`, but gas is paid by the Paymaster.

You will need to:

1. Create a project in Coinbase Developer Platform and enable Paymaster.
2. Allowlist the deployed leaderboard contract and `submitScore` function.
3. Use the Paymaster RPC URL in your smart account client (see Base docs: “Gasless transactions on Base using a
   Paymaster”).

## Farcaster auth and sharing

- **Auth**: Integrate **Sign in with Neynar (SIWN)**:
  - Create an app in the Neynar dashboard.
  - Embed the SIWN button in your UI and handle the callback to obtain `fid` + `signer_uuid`.
  - Use `fid` to personalize the experience and `signer_uuid` to publish casts or run mini-app flows.
- **Share results**: The app already links to Warpcast’s compose URL with score prefilled:
  - Replace `https://your-miniapp-url.example` in `src/components/Results.tsx` with your deployed URL.
  - Optionally, use Neynar’s APIs + the authenticated signer to post casts programmatically instead of opening Warpcast.

## Embedding in the Base App (Mini App)

Follow the Base Mini Apps quickstart:

1. Deploy the frontend to a public HTTPS URL (e.g. Vercel).
2. Add a Mini App manifest (e.g. `minikit.config.ts`) describing:
   - Name: `Social Trivia Quiz`
   - Icon, theme color, and category
   - Allowed chains: Base / Base Sepolia
   - Supported capabilities: wallet connection, gasless transactions
3. Use the Base account association tool to verify and sign the mini app deployment.
4. Publish the mini app by creating a post with your app URL in the Base app (per Base docs).

Once published, users can open **Social Trivia Quiz** directly inside the Base App with wallet context and
gasless score submissions.

