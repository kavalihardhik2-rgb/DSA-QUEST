export const REVIEW_INTERVAL_DAYS = [1, 3, 7, 16] as const;

export type MistakeEntry = {
  questionId: string;
  wrongCount: number;
  consecutiveCorrect: number;
  lastWrongIso: string;
};

export type ReviewItem = {
  questionId: string;
  stage: number; // 0..3 -> 1, 3, 7, 16 days
  nextDueDate: string; // YYYY-MM-DD in local calendar
};

export type TopicStat = {
  attempts: number;
  correct: number;
};

export type AchievementId =
  | 'first_world'
  | 'mistake_mastered'
  | 'mock_complete'
  | 'streak_3'
  | 'streak_7'
  | 'visualizer_explorer';

export type AchievementDef = {
  id: AchievementId;
  title: string;
  desc: string;
  icon: string;
};

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first_world', title: 'World Conqueror', desc: 'Complete all levels in any world', icon: '🌍' },
  { id: 'mistake_mastered', title: 'Lesson Learned', desc: 'Retry a mistake until correct twice in a row', icon: '🔁' },
  { id: 'mock_complete', title: 'Exam Ready', desc: 'Finish a timed VTU Mock Test', icon: '📝' },
  { id: 'streak_3', title: 'Consistent Learner', desc: 'Study 3 calendar days in a row', icon: '📅' },
  { id: 'streak_7', title: 'Week Warrior', desc: 'Study 7 calendar days in a row', icon: '🔥' },
  { id: 'visualizer_explorer', title: 'Visual Thinker', desc: 'Step through a BST or sorting visualizer', icon: '🔬' },
];

/** Format a Date as YYYY-MM-DD in the given IANA timeZone (or local if omitted). */
export function toCalendarDate(date: Date, timeZone?: string): string {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return fmt.format(date);
}

/** Add `days` to a YYYY-MM-DD calendar date without DST drift. */
export function addCalendarDays(ymd: string, days: number): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d + days));
  const yy = utc.getUTCFullYear();
  const mm = String(utc.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(utc.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function diffCalendarDays(fromYmd: string, toYmd: string): number {
  const [y1, m1, d1] = fromYmd.split('-').map(Number);
  const [y2, m2, d2] = toYmd.split('-').map(Number);
  const ms1 = Date.UTC(y1, m1 - 1, d1);
  const ms2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((ms2 - ms1) / 86_400_000);
}

export function updateDailyStreak(
  currentStreak: number,
  lastStudyDate: string | null,
  todayYmd: string,
): { dailyStreak: number; lastStudyDate: string } {
  if (!lastStudyDate) return { dailyStreak: 1, lastStudyDate: todayYmd };
  const diff = diffCalendarDays(lastStudyDate, todayYmd);
  if (diff <= 0) return { dailyStreak: Math.max(1, currentStreak), lastStudyDate };
  if (diff === 1) return { dailyStreak: currentStreak + 1, lastStudyDate: todayYmd };
  return { dailyStreak: 1, lastStudyDate: todayYmd };
}

export function recordMistakeAndReview(
  mistakes: Record<string, MistakeEntry>,
  reviews: Record<string, ReviewItem>,
  questionId: string,
  correct: boolean,
  todayYmd: string,
  nowIso: string,
): {
  mistakes: Record<string, MistakeEntry>;
  reviews: Record<string, ReviewItem>;
  masteredMistake: boolean;
} {
  const nextMistakes = { ...mistakes };
  const nextReviews = { ...reviews };
  let masteredMistake = false;

  if (correct) {
    const existingM = nextMistakes[questionId];
    if (existingM) {
      const consecutive = existingM.consecutiveCorrect + 1;
      if (consecutive >= 2) {
        delete nextMistakes[questionId];
        masteredMistake = true;
      } else {
        nextMistakes[questionId] = { ...existingM, consecutiveCorrect: consecutive };
      }
    }
    const existingR = nextReviews[questionId];
    const nextStage = existingR ? Math.min(existingR.stage + 1, REVIEW_INTERVAL_DAYS.length - 1) : 0;
    const days = REVIEW_INTERVAL_DAYS[nextStage];
    nextReviews[questionId] = {
      questionId,
      stage: nextStage,
      nextDueDate: addCalendarDays(todayYmd, days),
    };
  } else {
    const existingM = nextMistakes[questionId];
    nextMistakes[questionId] = {
      questionId,
      wrongCount: (existingM?.wrongCount || 0) + 1,
      consecutiveCorrect: 0,
      lastWrongIso: nowIso,
    };
    // Wrong answer resets spaced review to stage 0 (due in 1 day)
    nextReviews[questionId] = {
      questionId,
      stage: 0,
      nextDueDate: addCalendarDays(todayYmd, REVIEW_INTERVAL_DAYS[0]),
    };
  }

  return { mistakes: nextMistakes, reviews: nextReviews, masteredMistake };
}

export function getDueReviews(
  reviews: Record<string, ReviewItem>,
  todayYmd: string,
): ReviewItem[] {
  return Object.values(reviews)
    .filter((r) => r.nextDueDate <= todayYmd)
    .sort((a, b) => a.nextDueDate.localeCompare(b.nextDueDate));
}

export function getWeakestTopics(
  topicStats: Record<string, TopicStat>,
): { topic: string; accuracy: number; attempts: number }[] {
  return Object.entries(topicStats)
    .filter(([, s]) => s.attempts > 0)
    .map(([topic, s]) => ({
      topic,
      accuracy: Math.round((s.correct / s.attempts) * 100),
      attempts: s.attempts,
    }))
    .sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts);
}
