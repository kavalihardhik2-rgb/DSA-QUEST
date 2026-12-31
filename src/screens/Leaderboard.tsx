import type { LeaderboardEntry } from '../storage/save.ts';

type LeaderboardProps = {
  entries: LeaderboardEntry[];
  currentPlayer: string;
  onBack: () => void;
};

const MEDALS = ['🥇', '🥈', '🥉'];

export function Leaderboard({ entries, currentPlayer, onBack }: LeaderboardProps) {
  return (
    <main className="screen leaderboard-screen">
      <button type="button" className="back-btn" onClick={onBack}>
        ← Back
      </button>
      <div className="lb-title">🏆 Leaderboard</div>
      <div className="lb-wrap">
        <table className="lb-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Player</th>
              <th>XP</th>
              <th>Worlds</th>
            </tr>
          </thead>
          <tbody>
            {entries.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', color: 'var(--muted)', padding: '2rem' }}>
                  No entries yet. Be the first!
                </td>
              </tr>
            ) : (
              entries.map((entry, i) => {
                const isYou = entry.name.toLowerCase() === currentPlayer.toLowerCase();
                return (
                  <tr key={`${entry.name}-${i}`} className={isYou ? 'lb-you' : undefined}>
                    <td className="lb-rank">{MEDALS[i] || i + 1}</td>
                    <td>
                      {entry.name}
                      {isYou && (
                        <span style={{ color: 'var(--accent)', fontSize: '0.8rem' }}> (You)</span>
                      )}
                    </td>
                    <td style={{ fontFamily: 'var(--mono)', color: 'var(--accent)' }}>
                      {entry.xp}
                    </td>
                    <td style={{ color: 'var(--muted)' }}>{entry.worlds}/8</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      <button type="button" className="btn-primary" onClick={onBack}>
        Continue →
      </button>
    </main>
  );
}
