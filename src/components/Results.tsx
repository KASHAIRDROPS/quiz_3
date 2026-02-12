import React, { useMemo, useState } from "react";
import type { QuizResult } from "../App";
import { useAccount } from "wagmi";
import {
  IS_LEADERBOARD_CONFIGURED,
  LEADERBOARD_CONTRACT_ADDRESS,
  SOCIAL_TRIVIA_LEADERBOARD_ABI,
  getWalletClient
} from "../onchain";

type Props = {
  result: QuizResult;
  onRestart: () => void;
};

export const Results: React.FC<Props> = ({ result, onRestart }) => {
  const { isConnected, address } = useAccount();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fidInput, setFidInput] = useState("");
  const [challengeHandles, setChallengeHandles] = useState("");

  const percent = useMemo(
    () => Math.round((result.score / result.total) * 100),
    [result.score, result.total]
  );

  const farcasterShareUrl = useMemo(() => {
    const appUrlBase =
      typeof window !== "undefined" && window.location.origin
        ? window.location.origin
        : "https://social-trivia.example";
    const refPart = fidInput ? `?ref=${fidInput}` : "";
    const appUrlWithRef = `${appUrlBase}${refPart}`;

    const challengeSuffix = challengeHandles
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean)
      .map((h) => (h.startsWith("@") ? h : `@${h}`))
      .join(" ");

    const baseText = `I scored ${result.score}/${result.total} on @Kash_Web3's Trivia! Beat me? ${appUrlWithRef} #BaseTrivia`;
    const fullText = challengeSuffix ? `${baseText} ${challengeSuffix}` : baseText;

    const encoded = encodeURIComponent(fullText);
    return `https://warpcast.com/~/compose?text=${encoded}`;
  }, [challengeHandles, fidInput, result.score, result.total]);

  const handleOnchainSubmit = async () => {
    if (!IS_LEADERBOARD_CONFIGURED) {
      setError("Leaderboard contract is not configured. Please set VITE_LEADERBOARD_ADDRESS.");
      return;
    }

    if (!isConnected || !address) return;
    if (!fidInput) {
      setError("Enter your Farcaster FID to submit onchain.");
      return;
    }

    let fid: bigint;
    try {
      fid = BigInt(fidInput);
    } catch {
      setError("Invalid Farcaster FID. Please enter a numeric ID.");
      return;
    }

    // Optional referral FID from URL (?ref=1234)
    let referrerFid = 0n;
    try {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get("ref");
      if (ref) {
        const parsed = BigInt(ref);
        if (parsed !== fid) {
          referrerFid = parsed;
        }
      }
    } catch {
      // ignore
    }

    setError(null);
    setSubmitting(true);
    try {
      const walletClient = getWalletClient();
      if (!walletClient) {
        throw new Error("No wallet client available");
      }

      // NOTE: For full gasless UX, replace this walletClient with a smart account
      // client configured to use Base's Paymaster RPC (ERC-4337).
      await walletClient.writeContract({
        address: LEADERBOARD_CONTRACT_ADDRESS,
        abi: SOCIAL_TRIVIA_LEADERBOARD_ABI,
        functionName: "submitScore",
        args: [result.score, fid, referrerFid],
        account: address
      });

      setSubmitted(true);
    } catch (e) {
      console.error(e);
      setError("Failed to submit score onchain. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card">
      <h2>Your results</h2>
      <p className="score-text">
        You scored <strong>{result.score}</strong> out of <strong>{result.total}</strong> (
        <strong>{percent}%</strong>)
      </p>

      <div className="actions-column">
        <button className="secondary" onClick={onRestart}>
          Play again
        </button>

        <div className="divider" />

        <label className="fid-label">
          <span className="hint small">Farcaster FID (from SIWN or Warpcast profile)</span>
          <input
            className="fid-input"
            placeholder="e.g. 12345"
            value={fidInput}
            onChange={(e) => setFidInput(e.target.value.replace(/\D/g, ""))}
          />
        </label>

        <label className="fid-label">
          <span className="hint small">Challenge mode: Farcaster handles to tag (comma-separated)</span>
          <input
            className="fid-input"
            placeholder="@friend1, @friend2"
            value={challengeHandles}
            onChange={(e) => setChallengeHandles(e.target.value)}
          />
        </label>

        <button
          className="primary"
          disabled={!isConnected || submitting || submitted || !IS_LEADERBOARD_CONFIGURED}
          onClick={handleOnchainSubmit}
        >
          {submitted ? "Score submitted onchain" : submitting ? "Submitting..." : "Submit score to Base leaderboard"}
        </button>
        {!isConnected && <p className="hint">Connect your Base wallet above to submit to the leaderboard.</p>}
        {error && <p className="error">{error}</p>}

        <a className="farcaster-share" href={farcasterShareUrl} target="_blank" rel="noreferrer">
          Share results on Farcaster
        </a>
      </div>

      <p className="hint small">
        Onchain submissions are designed to be gasless using Base Paymaster. When configured, your score will be
        sponsored so you pay 0 gas.
      </p>
      {IS_LEADERBOARD_CONFIGURED ? (
        <p className="hint small">
          Contract: <code>{LEADERBOARD_CONTRACT_ADDRESS}</code>
        </p>
      ) : (
        <p className="hint small">
          Leaderboard contract is not configured. Set <code>VITE_LEADERBOARD_ADDRESS</code> to enable onchain
          submissions.
        </p>
      )}
    </section>
  );
};

