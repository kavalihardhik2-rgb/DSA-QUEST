import { calculatePlayerLevel } from '../engine/scoring.ts';

type TopbarProps = {
  player: string;
  xp: number;
  streak: number;
  dailyStreak: number;
  dueCount: number;
  onOpenLeaderboard: () => void;
  onOpenVisualizers: () => void;
  onOpenExam: () => void;
  onOpenReview: () => void;
};

export function Topbar({
  player,
  xp,
  streak,
  dailyStreak,
  dueCount,
  onOpenLeaderboard,
  onOpenVisualizers,
  onOpenExam,
  onOpenReview,
}: TopbarProps) {
  const level = calculatePlayerLevel(xp);
  const xpInLevel = xp % 100;

  return (
    <div className="topbar">
      <div className="topbar-left">
        <div className="player-badge">
          <div className="avatar">{player.charAt(0).toUpperCase()}</div>
          <div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{player}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Level {level}</div>
          </div>
        </div>
        <div className="xp-bar-wrap">
          <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>XP</span>
          <div className="xp-track">
            <div className="xp-fill" style={{ width: `${xpInLevel}%` }} />
          </div>
          <span style={{ fontSize: '0.8rem', fontFamily: 'var(--mono)', color: 'var(--accent)' }}>
            {xp} XP
          </span>
        </div>
        {dailyStreak > 0 && (
          <div className="stat-chip" title="Daily study streak">
            📅 <span>{dailyStreak}d</span>
          </div>
        )}
        {streak >= 2 && (
          <div className="streak-badge" title="Answer streak">
            🔥 <span>{streak}</span>
          </div>
        )}
      </div>
      <div className="topbar-right" style={{ flexWrap: 'wrap' }}>
        <button
          type="button"
          className="btn-secondary"
          style={{ padding: '8px 12px', fontSize: '0.82rem' }}
          onClick={onOpenVisualizers}
        >
          🔬 Visualizers
        </button>
        <button
          type="button"
          className="btn-secondary"
          style={{ padding: '8px 12px', fontSize: '0.82rem' }}
          onClick={onOpenExam}
        >
          🎓 VTU Exam
        </button>
        <button
          type="button"
          className="btn-secondary"
          style={{ padding: '8px 12px', fontSize: '0.82rem' }}
          onClick={onOpenReview}
        >
          🧠 Review{dueCount > 0 ? ` (${dueCount})` : ''}
        </button>
        <button
          type="button"
          className="btn-secondary"
          style={{ padding: '8px 12px', fontSize: '0.82rem' }}
          onClick={onOpenLeaderboard}
        >
          🏆 Board
        </button>
      </div>
    </div>
  );
}
