import { useCallback, useEffect, useState } from 'react';
import { Notifications, type NotificationItem } from './components/Notifications.tsx';
import { Particles } from './components/Particles.tsx';
import { QUESTIONS, WORLDS } from './content/index.ts';
import type { Question, World } from './content/types.ts';
import {
  getDueReviews,
  recordMistakeAndReview,
  toCalendarDate,
  updateDailyStreak,
  type AchievementId,
} from './engine/review.ts';
import {
  calculateAccuracy,
  calculatePlayerLevel,
  calculateRunXp,
  calculateStars,
  calculateXpDelta,
} from './engine/scoring.ts';
import { shuffleArray } from './engine/shuffle.ts';
import { ExamScreen } from './screens/Exam.tsx';
import { Home } from './screens/Home.tsx';
import { Leaderboard } from './screens/Leaderboard.tsx';
import { MapScreen, type QuizMode } from './screens/Map.tsx';
import { Quiz } from './screens/Quiz.tsx';
import { Results } from './screens/Results.tsx';
import { ReviewScreen } from './screens/Review.tsx';
import { Visualizer } from './screens/Visualizer.tsx';
import {
  computeLegacyBestXp,
  createEmptySave,
  getSavedPlayers,
  loadPlayerSave,
  migrateLegacyStorage,
  readLeaderboard,
  savePlayerSave,
  updateLeaderboardEntry,
  type SaveData,
  type VtuScheme,
} from './storage/save.ts';

type Screen = 'home' | 'map' | 'quiz' | 'results' | 'leaderboard' | 'visualizer' | 'exam' | 'review';

type LastResult = {
  correct: number;
  total: number;
  score: number;
  stars: number;
  xpEarned: number;
  accuracy: number;
  newBest: boolean;
};

function levelQuestionCount(key: string): number {
  const [worldId, lvlStr] = key.split('-');
  const levelNum = Number(lvlStr) + 1;
  const count = QUESTIONS.filter((q) => q.world === worldId && q.level === levelNum).length;
  return count > 0 ? Math.min(5, count) : 5;
}

function grantAchievement(list: AchievementId[], id: AchievementId): AchievementId[] {
  return list.includes(id) ? list : [...list, id];
}

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [savedPlayers, setSavedPlayers] = useState<SaveData[]>([]);
  const [save, setSave] = useState<SaveData>(() => createEmptySave(''));
  const [selectedWorld, setSelectedWorld] = useState<World | null>(null);
  const [quizMode, setQuizMode] = useState<QuizMode>('challenge');
  const [activeLevel, setActiveLevel] = useState<{
    world: World;
    levelIndex: number;
    questions: Question[];
    isCustomSession?: boolean;
  } | null>(null);
  const [quizRunId, setQuizRunId] = useState(0);
  const [lastResult, setLastResult] = useState<LastResult | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const notify = useCallback((message: string, type: 'info' | 'success' | 'error' = 'info') => {
    const id = Date.now() + Math.random();
    setNotifications((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 2800);
  }, []);

  useEffect(() => {
    migrateLegacyStorage(window.localStorage, levelQuestionCount);
    setSavedPlayers(getSavedPlayers(window.localStorage, levelQuestionCount));
  }, []);

  const persistSave = useCallback((next: SaveData) => {
    savePlayerSave(window.localStorage, next);
    setSavedPlayers(getSavedPlayers(window.localStorage, levelQuestionCount));
  }, []);

  const handleStartPlayer = (rawName: string) => {
    const name = rawName.trim();
    if (!name) {
      notify('Please enter your name!', 'error');
      return;
    }
    const existing = loadPlayerSave(window.localStorage, name, levelQuestionCount);
    if (existing) {
      setSave(existing);
      notify(`Welcome back, ${existing.player}!`, 'success');
    } else {
      setSave(createEmptySave(name));
      notify(`Welcome, ${name}! Let's begin!`, 'info');
    }
    setSelectedWorld(null);
    setScreen('map');
  };

  const drawLevelQuestions = (world: World, levelIndex: number): Question[] => {
    const pool = QUESTIONS.filter((q) => q.world === world.id && q.level === levelIndex + 1);
    return shuffleArray(pool).slice(0, Math.min(5, pool.length));
  };

  const handleStartLevel = (world: World, levelIndex: number) => {
    setActiveLevel({
      world,
      levelIndex,
      questions: drawLevelQuestions(world, levelIndex),
    });
    setQuizRunId((id) => id + 1);
    setScreen('quiz');
  };

  const handleStartCustomQuiz = (title: string, questions: Question[]) => {
    if (questions.length === 0) return;
    const dummyWorld: World = {
      id: 'custom',
      icon: '📘',
      name: title,
      desc: title,
      color: '#00d4ff',
      levels: 1,
      unlock: 0,
      levelNames: [title],
    };
    setActiveLevel({
      world: dummyWorld,
      levelIndex: 0,
      questions,
      isCustomSession: true,
    });
    setQuizRunId((id) => id + 1);
    setScreen('quiz');
  };

  const handleStreakChange = useCallback((correct: boolean) => {
    setSave((prev) => ({
      ...prev,
      streak: correct ? prev.streak + 1 : 0,
    }));
  }, []);

  const handleQuestionResult = useCallback((question: Question, correct: boolean) => {
    const now = new Date();
    const todayYmd = toCalendarDate(now);
    const nowIso = now.toISOString();

    setSave((prev) => {
      const mr = recordMistakeAndReview(
        prev.mistakes,
        prev.reviews,
        question.id,
        correct,
        todayYmd,
        nowIso,
      );
      const prevStat = prev.topicStats[question.topic] || { attempts: 0, correct: 0 };
      const nextTopicStats = {
        ...prev.topicStats,
        [question.topic]: {
          attempts: prevStat.attempts + 1,
          correct: prevStat.correct + (correct ? 1 : 0),
        },
      };
      const streakRes = updateDailyStreak(prev.dailyStreak, prev.lastStudyDate, todayYmd);
      let achievements = prev.achievements;
      if (mr.masteredMistake) achievements = grantAchievement(achievements, 'mistake_mastered');
      if (streakRes.dailyStreak >= 3) achievements = grantAchievement(achievements, 'streak_3');
      if (streakRes.dailyStreak >= 7) achievements = grantAchievement(achievements, 'streak_7');

      const next: SaveData = {
        ...prev,
        mistakes: mr.mistakes,
        reviews: mr.reviews,
        topicStats: nextTopicStats,
        dailyStreak: streakRes.dailyStreak,
        lastStudyDate: streakRes.lastStudyDate,
        achievements,
      };
      savePlayerSave(window.localStorage, next);
      return next;
    });
  }, []);

  const handleFinishQuiz = ({
    correct,
    total,
    score,
  }: {
    correct: number;
    total: number;
    score: number;
  }) => {
    if (!activeLevel) return;
    const { world, levelIndex, isCustomSession } = activeLevel;
    const accuracy = calculateAccuracy(correct, total);
    const stars = calculateStars(correct, total);

    if (isCustomSession) {
      const xpEarned = correct * 10;
      const nextXp = save.xp + xpEarned;
      const nextSave: SaveData = {
        ...save,
        xp: nextXp,
        level: calculatePlayerLevel(nextXp),
      };
      persistSave(nextSave);
      setSave(nextSave);
      setLastResult({ correct, total, score, stars, xpEarned, accuracy, newBest: false });
      setScreen('results');
      return;
    }

    const runXp = calculateRunXp(correct, stars);
    const key = `${world.id}-${levelIndex}`;
    const prevEntry = save.completed[key];
    const prevStars = prevEntry ? prevEntry.stars : 0;
    const prevScore = prevEntry ? prevEntry.score : 0;
    const prevBestXp = prevEntry
      ? typeof prevEntry.bestXp === 'number'
        ? prevEntry.bestXp
        : computeLegacyBestXp(prevStars, total)
      : 0;
    const xpEarned = calculateXpDelta(runXp, prevBestXp);
    const newBest = score > prevScore;

    const nextCompleted = { ...save.completed };
    if (stars >= 1 || prevStars >= 1) {
      nextCompleted[key] = {
        stars: Math.max(stars, prevStars),
        score: Math.max(score, prevScore),
        bestXp: Math.max(runXp, prevBestXp),
      };
    }

    const worldsCompleted = WORLDS.filter((w) => {
      const done = Object.keys(nextCompleted).filter(
        (k) => k.startsWith(`${w.id}-`) && nextCompleted[k] && nextCompleted[k].stars >= 1,
      ).length;
      return done >= w.levels;
    }).length;

    let achievements = save.achievements;
    if (worldsCompleted >= 1) achievements = grantAchievement(achievements, 'first_world');

    const nextXp = save.xp + xpEarned;
    const nextSave: SaveData = {
      ...save,
      xp: nextXp,
      level: calculatePlayerLevel(nextXp),
      completed: nextCompleted,
      achievements,
    };

    persistSave(nextSave);
    updateLeaderboardEntry(window.localStorage, {
      name: nextSave.player,
      xp: nextSave.xp,
      worlds: worldsCompleted,
    });
    setSave(nextSave);
    setLastResult({ correct, total, score, stars, xpEarned, accuracy, newBest });
    setScreen('results');
  };

  const todayYmd = toCalendarDate(new Date());
  const dueCount = getDueReviews(save.reviews, todayYmd).length;

  return (
    <>
      <Particles />
      <Notifications items={notifications} />

      {screen === 'home' && (
        <Home savedPlayers={savedPlayers} onStartPlayer={handleStartPlayer} />
      )}

      {screen === 'map' && (
        <MapScreen
          save={save}
          selectedWorld={selectedWorld}
          quizMode={quizMode}
          dueCount={dueCount}
          onChangeMode={setQuizMode}
          onSelectWorld={setSelectedWorld}
          onStartLevel={handleStartLevel}
          onOpenLeaderboard={() => setScreen('leaderboard')}
          onOpenVisualizers={() => setScreen('visualizer')}
          onOpenExam={() => setScreen('exam')}
          onOpenReview={() => setScreen('review')}
          onNotify={notify}
        />
      )}

      {screen === 'visualizer' && (
        <Visualizer
          onBack={() => setScreen('map')}
          onStepExplore={() => {
            setSave((prev) => {
              const next: SaveData = {
                ...prev,
                achievements: grantAchievement(prev.achievements, 'visualizer_explorer'),
              };
              persistSave(next);
              return next;
            });
          }}
        />
      )}

      {screen === 'exam' && (
        <ExamScreen
          scheme={save.scheme}
          onSelectScheme={(scheme: VtuScheme) => {
            const next: SaveData = { ...save, scheme };
            persistSave(next);
            setSave(next);
          }}
          onStartModuleQuiz={(modNum, qs) => handleStartCustomQuiz(`Module ${modNum} Practice`, qs)}
          onMockComplete={() => {
            setSave((prev) => {
              const next: SaveData = {
                ...prev,
                achievements: grantAchievement(prev.achievements, 'mock_complete'),
              };
              persistSave(next);
              return next;
            });
          }}
          onBack={() => setScreen('map')}
        />
      )}

      {screen === 'review' && (
        <ReviewScreen
          save={save}
          onStartReviewQuiz={(title, qs) => handleStartCustomQuiz(title, qs)}
          onImportSave={(imported) => {
            persistSave(imported);
            setSave(imported);
          }}
          onNotify={notify}
          onBack={() => setScreen('map')}
        />
      )}

      {screen === 'quiz' && activeLevel && (
        <Quiz
          key={`${activeLevel.world.id}-${activeLevel.levelIndex}-${quizRunId}`}
          world={activeLevel.world}
          levelIndex={activeLevel.levelIndex}
          questions={activeLevel.questions}
          mode={quizMode}
          onStreakChange={handleStreakChange}
          onQuestionResult={handleQuestionResult}
          onFinish={handleFinishQuiz}
          onExit={() => setScreen('map')}
          onNotify={notify}
        />
      )}

      {screen === 'results' && lastResult && (
        <Results
          correct={lastResult.correct}
          total={lastResult.total}
          score={lastResult.score}
          stars={lastResult.stars}
          xpEarned={lastResult.xpEarned}
          totalXp={save.xp}
          accuracy={lastResult.accuracy}
          newBest={lastResult.newBest}
          onRetry={() => {
            if (!activeLevel) return;
            if (activeLevel.isCustomSession) {
              setQuizRunId((id) => id + 1);
              setScreen('quiz');
            } else {
              handleStartLevel(activeLevel.world, activeLevel.levelIndex);
            }
          }}
          onMap={() => setScreen('map')}
        />
      )}

      {screen === 'leaderboard' && (
        <Leaderboard
          entries={readLeaderboard(window.localStorage)}
          currentPlayer={save.player}
          onBack={() => setScreen('map')}
        />
      )}
    </>
  );
}
