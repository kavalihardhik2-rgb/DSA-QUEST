import { useRef } from 'react';
import { QUESTIONS } from '../content/index.ts';
import type { Question } from '../content/types.ts';
import {
  ACHIEVEMENTS,
  getDueReviews,
  getWeakestTopics,
  toCalendarDate,
} from '../engine/review.ts';
import { exportSaveJson, importSaveJson, type SaveData } from '../storage/save.ts';

type ReviewProps = {
  save: SaveData;
  onStartReviewQuiz: (title: string, questions: Question[]) => void;
  onImportSave: (imported: SaveData) => void;
  onNotify: (msg: string, type: 'info' | 'success' | 'error') => void;
  onBack: () => void;
};

export function ReviewScreen({
  save,
  onStartReviewQuiz,
  onImportSave,
  onNotify,
  onBack,
}: ReviewProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const todayYmd = toCalendarDate(new Date());
  const dueReviews = getDueReviews(save.reviews, todayYmd);
  const mistakeIds = Object.keys(save.mistakes);
  const weakTopics = getWeakestTopics(save.topicStats);

  const mistakeQuestions = QUESTIONS.filter((q) => mistakeIds.includes(q.id));
  const dueQuestions = QUESTIONS.filter((q) => dueReviews.some((r) => r.questionId === q.id));

  const handleExport = () => {
    const json = exportSaveJson(save);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dsa-quest-${save.player.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Progress exported as JSON!', 'success');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const imported = importSaveJson(text);
      if (!imported) {
        onNotify('Invalid save file.', 'error');
        return;
      }
      onImportSave(imported);
      onNotify(`Imported progress for ${imported.player}!`, 'success');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <main className="screen map-screen">
      <div className="flex-row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <button type="button" className="back-btn" onClick={onBack}>
          ← Back to Map
        </button>
        <div className="section-title">🧠 Review &amp; Retention</div>
      </div>

      <div style={{ maxWidth: 1000, width: '100%', margin: '0 auto', display: 'grid', gap: '1rem' }}>
        <div className="stats-bar">
          <div className="stat-chip">
            📅 Daily Streak: <span>{save.dailyStreak}</span> day(s)
          </div>
          <div className="stat-chip">
            ❌ Mistakes to Master: <span>{mistakeQuestions.length}</span>
          </div>
          <div className="stat-chip">
            ⏰ Spaced Reviews Due: <span>{dueQuestions.length}</span>
          </div>
        </div>

        <div className="worlds-grid">
          <div className="world-card" style={{ cursor: 'default' }}>
            <div className="world-name" style={{ color: 'var(--danger)' }}>
              📓 Mistake Notebook
            </div>
            <p className="world-desc">
              Every wrong answer is saved here until you answer it correctly twice in a row.
            </p>
            <button
              type="button"
              className="btn-primary"
              disabled={mistakeQuestions.length === 0}
              onClick={() => onStartReviewQuiz('Mistake Notebook', mistakeQuestions.slice(0, 5))}
            >
              {mistakeQuestions.length === 0
                ? 'No Mistakes Pending'
                : `Retry Mistakes (${mistakeQuestions.length})`}
            </button>
          </div>

          <div className="world-card" style={{ cursor: 'default' }}>
            <div className="world-name" style={{ color: 'var(--accent)' }}>
              ⏰ Spaced Review (1 · 3 · 7 · 16d)
            </div>
            <p className="world-desc">
              Questions due for review today based on your memory schedule.
            </p>
            <button
              type="button"
              className="btn-primary"
              disabled={dueQuestions.length === 0}
              onClick={() => onStartReviewQuiz('Spaced Review', dueQuestions.slice(0, 5))}
            >
              {dueQuestions.length === 0
                ? 'Nothing Due Today'
                : `Review Due (${dueQuestions.length})`}
            </button>
          </div>
        </div>

        <div className="viz-controls-card">
          <div className="flex-row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div className="question-category" style={{ marginBottom: 0 }}>
              Weak-Topic Accuracy
            </div>
            {weakTopics.length > 0 && (
              <button
                type="button"
                className="btn-primary"
                style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                onClick={() => {
                  const weakest = weakTopics[0].topic;
                  const qs = QUESTIONS.filter((q) => q.topic === weakest).slice(0, 5);
                  if (qs.length > 0) onStartReviewQuiz(`Weakest: ${weakest}`, qs);
                }}
              >
                🎯 Practise Weakest ({weakTopics[0].topic})
              </button>
            )}
          </div>
          {weakTopics.length === 0 ? (
            <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>
              Complete a quiz to see topic-by-topic accuracy.
            </p>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {weakTopics.slice(0, 10).map((t) => (
                <span key={t.topic} className="stat-chip">
                  {t.topic}: <span>{t.accuracy}%</span> ({t.attempts})
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="viz-controls-card">
          <div className="question-category" style={{ marginBottom: 0 }}>
            Learning Achievements
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {ACHIEVEMENTS.map((a) => {
              const unlocked = save.achievements.includes(a.id);
              return (
                <div
                  key={a.id}
                  className="stat-chip"
                  style={{
                    opacity: unlocked ? 1 : 0.45,
                    borderColor: unlocked ? 'var(--accent3)' : 'var(--border)',
                  }}
                >
                  {a.icon} <strong>{a.title}</strong> — {a.desc}
                </div>
              );
            })}
          </div>
        </div>

        <div className="viz-controls-card">
          <div className="question-category" style={{ marginBottom: 0 }}>
            Export / Import Progress
          </div>
          <div className="flex-row" style={{ flexWrap: 'wrap' }}>
            <button type="button" className="btn-secondary" onClick={handleExport}>
              ⬇ Export Progress (.json)
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => fileRef.current?.click()}
            >
              ⬆ Import Progress (.json)
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              style={{ display: 'none' }}
              onChange={handleImportFile}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
