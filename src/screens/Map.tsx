import type { CSSProperties } from 'react';
import { Topbar } from '../components/Topbar.tsx';
import { QUESTIONS, WORLDS } from '../content/index.ts';
import type { World } from '../content/types.ts';
import { getLevelDifficulty, isWorldUnlocked } from '../engine/scoring.ts';
import type { SaveData } from '../storage/save.ts';

export type QuizMode = 'challenge' | 'learn';

type MapProps = {
  save: SaveData;
  selectedWorld: World | null;
  quizMode: QuizMode;
  dueCount: number;
  onChangeMode: (mode: QuizMode) => void;
  onSelectWorld: (world: World | null) => void;
  onStartLevel: (world: World, levelIndex: number) => void;
  onOpenLeaderboard: () => void;
  onOpenVisualizers: () => void;
  onOpenExam: () => void;
  onOpenReview: () => void;
  onNotify: (msg: string, type: 'info' | 'success' | 'error') => void;
};

export function MapScreen({
  save,
  selectedWorld,
  quizMode,
  dueCount,
  onChangeMode,
  onSelectWorld,
  onStartLevel,
  onOpenLeaderboard,
  onOpenVisualizers,
  onOpenExam,
  onOpenReview,
  onNotify,
}: MapProps) {
  if (selectedWorld) {
    return (
      <main className="screen map-screen">
        <div className="flex-row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <button type="button" className="back-btn" onClick={() => onSelectWorld(null)}>
            ← Back to Map
          </button>
          <div className="mode-toggle" role="group" aria-label="Practice mode">
            <button
              type="button"
              className={`viz-tab${quizMode === 'challenge' ? ' active' : ''}`}
              onClick={() => onChangeMode('challenge')}
            >
              ⏱ Challenge (Timed + Hearts)
            </button>
            <button
              type="button"
              className={`viz-tab${quizMode === 'learn' ? ' active' : ''}`}
              onClick={() => onChangeMode('learn')}
            >
              📘 Learn (Untimed)
            </button>
          </div>
        </div>

        <div className="section-title">
          {selectedWorld.icon} {selectedWorld.name}
        </div>
        <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '0.9rem' }}>
          {selectedWorld.desc}
        </p>
        <div className="levels-grid">
          {selectedWorld.levelNames.map((lvlName, li) => {
            const key = `${selectedWorld.id}-${li}`;
            const entry = save.completed[key];
            const stars = entry ? entry.stars : 0;
            const done = stars >= 1;
            const lvlQuestions = QUESTIONS.filter(
              (q) => q.world === selectedWorld.id && q.level === li + 1,
            );
            const diff = getLevelDifficulty(lvlQuestions);
            const drawCount = Math.min(5, lvlQuestions.length);

            return (
              <button
                key={key}
                type="button"
                className={`level-card${done ? ' done-lvl' : ''}`}
                onClick={() => onStartLevel(selectedWorld, li)}
              >
                <div className="level-num">Level {li + 1}</div>
                <div className="level-name">{lvlName}</div>
                <div className="level-type">
                  {drawCount} Questions (pool {lvlQuestions.length})
                </div>
                <div className="level-stars">
                  {done ? '⭐'.repeat(stars) + '☆'.repeat(3 - stars) : '▶'}
                </div>
                <span className={`difficulty-badge ${diff}`}>
                  {quizMode === 'learn'
                    ? '📘 Untimed'
                    : diff === 'easy'
                      ? '🟢 Easy · 20s'
                      : diff === 'medium'
                        ? '🟡 Medium · 35s'
                        : '🔴 Hard · 55s'}
                </span>
              </button>
            );
          })}
        </div>
      </main>
    );
  }

  return (
    <main className="screen map-screen">
      <Topbar
        player={save.player}
        xp={save.xp}
        streak={save.streak}
        dailyStreak={save.dailyStreak}
        dueCount={dueCount}
        onOpenLeaderboard={onOpenLeaderboard}
        onOpenVisualizers={onOpenVisualizers}
        onOpenExam={onOpenExam}
        onOpenReview={onOpenReview}
      />

      <div className="map-title">
        <h2>Choose Your World</h2>
        <p>Complete levels to unlock new worlds, earn XP, or open the Visualizers</p>
      </div>

      <div className="worlds-grid">
        {WORLDS.map((world) => {
          const unlocked = isWorldUnlocked(world, save.xp);
          const completedKeys = Object.keys(save.completed).filter((k) => {
            const entry = save.completed[k];
            return k.startsWith(`${world.id}-`) && entry && entry.stars >= 1;
          });
          const completedLevels = completedKeys.length;
          const allDone = completedLevels >= world.levels;
          const pct = Math.round((completedLevels / world.levels) * 100);
          const avgStars = allDone
            ? Math.round(
                completedKeys.reduce((acc, k) => acc + (save.completed[k]?.stars || 0), 0) /
                  world.levels,
              )
            : 0;

          return (
            <button
              key={world.id}
              type="button"
              className={`world-card${!unlocked ? ' locked' : ''}${allDone ? ' completed' : ''}`}
              style={{ '--card-accent': world.color } as CSSProperties}
              aria-label={`${world.name}${!unlocked ? ', locked' : ''}`}
              onClick={() => {
                if (unlocked) {
                  onSelectWorld(world);
                } else {
                  onNotify(`Need ${world.unlock - save.xp} more XP to unlock!`, 'error');
                }
              }}
            >
              {!unlocked ? (
                <div className="lock-badge">🔒</div>
              ) : allDone ? (
                <div className="star-badge">
                  {'⭐'.repeat(avgStars)}
                  {'☆'.repeat(3 - avgStars)}
                </div>
              ) : null}
              <div className="world-icon">{world.icon}</div>
              <div className="world-name" style={{ color: world.color }}>
                {world.name}
              </div>
              <div className="world-desc">{world.desc}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: '0.75rem' }}>
                {!unlocked ? (
                  <>
                    🔓 Unlock at <strong style={{ color: world.color }}>{world.unlock} XP</strong>
                  </>
                ) : (
                  `${completedLevels}/${world.levels} levels complete`
                )}
              </div>
              <div className="world-progress">
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${!unlocked ? 0 : pct}%`, background: world.color }}
                  />
                </div>
                <div className="progress-text">{!unlocked ? '0' : pct}%</div>
              </div>
            </button>
          );
        })}
      </div>
    </main>
  );
}
