import React, { useEffect, useState } from "react";
import {
  IS_LEADERBOARD_CONFIGURED,
  LEADERBOARD_CONTRACT_ADDRESS,
  SOCIAL_TRIVIA_LEADERBOARD_ABI,
  publicClient
} from "../onchain";

type RawEntry = {
  player: `0x${string}`;
  fid: bigint;
  score: number;
  timestamp: bigint;
};

type UiEntry = {
  player: string;
  fid: string;
  score: number;
  timestamp: number;
};

export const Leaderboard: React.FC = () => {
  const [entries, setEntries] = useState<UiEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      if (!IS_LEADERBOARD_CONFIGURED) {
        setError("Leaderboard contract is not configured. Please set VITE_LEADERBOARD_ADDRESS.");
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const raw = (await publicClient.readContract({
          address: LEADERBOARD_CONTRACT_ADDRESS,
          abi: SOCIAL_TRIVIA_LEADERBOARD_ABI,
          functionName: "getTopEntries"
        })) as RawEntry[];

        const cleaned = raw
          .filter((e) => e.player !== "0x0000000000000000000000000000000000000000" && e.score > 0)
          .map((e) => ({
            player: `${e.player.slice(0, 6)}...${e.player.slice(-4)}`,
            fid: e.fid.toString(),
            score: Number(e.score),
            timestamp: Number(e.timestamp)
          }))
          .sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            return b.timestamp - a.timestamp;
          })
          .slice(0, 100);

        setEntries(cleaned);
      } catch (err) {
        console.error(err);
        setError("Unable to load leaderboard yet.");
      } finally {
        setLoading(false);
      }
    };

    void fetchLeaderboard();
    const interval = setInterval(fetchLeaderboard, 15000); // refresh every 15s
    return () => clearInterval(interval);
  }, []);

  if (loading && entries.length === 0) {
    return (
      <section className="card leaderboard-card">
        <h2>Leaderboard</h2>
        <p className="hint">Loading top scores…</p>
      </section>
    );
  }

  return (
    <section className="card leaderboard-card">
      <h2>Leaderboard</h2>
      {error && <p className="error">{error}</p>}
      {entries.length === 0 ? (
        <p className="hint">No scores onchain yet. Be the first!</p>
      ) : (
        <ol className="leaderboard-list">
          {entries.map((e, idx) => (
            <li key={`${e.player}-${e.fid}-${e.timestamp}`} className="leaderboard-row">
              <span className="rank">#{idx + 1}</span>
              <div className="leaderboard-main">
                <span className="leaderboard-player">{e.player}</span>
                <span className="leaderboard-fid">FID {e.fid}</span>
              </div>
              <span className="leaderboard-score">{e.score}/5</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
};

