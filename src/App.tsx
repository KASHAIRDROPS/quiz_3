import React, { useState } from "react";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import { Quiz } from "./components/Quiz";
import { Results } from "./components/Results";
import { Leaderboard } from "./components/Leaderboard";

export type QuizResult = {
  score: number;
  total: number;
};

export const App: React.FC = () => {
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();

  const [result, setResult] = useState<QuizResult | null>(null);

  return (
    <div className="app-root">
      <header className="app-header">
        <div>
          <div className="avatar-row">
            <div className="avatar-circle">ST</div>
            <div>
              <h1>Social Trivia Quiz</h1>
              <p className="subtitle">
                5 randomized web3 questions on DeFi, NFTs and blockchain. Submit your score on Base and share it on
                Farcaster.
              </p>
            </div>
          </div>
        </div>
        <div className="wallet-controls">
          {isConnected ? (
            <>
              <span className="wallet-address">
                {address?.slice(0, 6)}...{address?.slice(-4)}
              </span>
              <button className="secondary" onClick={() => disconnect()}>
                Disconnect
              </button>
            </>
          ) : (
            <button className="primary" onClick={() => connect()}>
              Connect wallet (Base)
            </button>
          )}
        </div>
      </header>

      <main className="app-main">
        <div className="app-main-column">
          {!result ? (
            <Quiz onComplete={setResult} />
          ) : (
            <Results result={result} onRestart={() => setResult(null)} />
          )}
          <Leaderboard />
        </div>
      </main>
    </div>
  );
};

