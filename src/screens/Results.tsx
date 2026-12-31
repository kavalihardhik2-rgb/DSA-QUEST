import { getResultTitleIndex } from '../engine/scoring.ts';

type ResultsProps = {
  correct: number;
  total: number;
  score: number;
  stars: number;
  xpEarned: number;
  totalXp: number;
  accuracy: number;
  newBest: boolean;
  onRetry: () => void;
  onMap: () => void;
};

const EMOJIS = ['😢', '😐', '😊', '⭐', '🏆'];
const TITLES = ['Keep Trying!', 'Not Bad!', 'Good Job!', 'Excellent!', 'Perfect!'];

export function Results({
  correct,
  total,
  score,
  stars,
  xpEarned,
  totalXp,
  accuracy,
  newBest,
  onRetry,
  onMap,
}: ResultsProps) {
  const idx = getResultTitleIndex(stars, accuracy);
  const titleText = newBest ? `🎉 New Record! ${TITLES[idx]}` : TITLES[idx];

  return (
    <main className="screen results-screen">
      <div className="result-emoji">{EMOJIS[idx]}</div>
      <div className="result-title">{titleText}</div>
      <div className="result-score-big">+{xpEarned} XP</div>
      <div className="stars-display">
        {[0, 1, 2].map((i) => (
          <span key={i} style={{ opacity: i < stars ? 1 : 0.3 }}>
            {i < stars ? '⭐' : '☆'}
          </span>
        ))}
      </div>
      <div className="result-stats">
        <div className="result-stat">
          <div className="result-stat-val">
            {correct}/{total}
          </div>
          <div className="result-stat-lbl">Correct</div>
        </div>
        <div className="result-stat">
          <div className="result-stat-val">{accuracy}%</div>
          <div className="result-stat-lbl">Accuracy</div>
        </div>
        <div className="result-stat">
          <div className="result-stat-val">{score}</div>
          <div className="result-stat-lbl">Points</div>
        </div>
        <div className="result-stat">
          <div className="result-stat-val">{totalXp}</div>
          <div className="result-stat-lbl">Total XP</div>
        </div>
      </div>
      <div className="result-actions">
        <button type="button" className="btn-secondary" onClick={onRetry}>
          ↺ Retry
        </button>
        <button type="button" className="btn-primary" onClick={onMap}>
          🗺 World Map
        </button>
      </div>
    </main>
  );
}
