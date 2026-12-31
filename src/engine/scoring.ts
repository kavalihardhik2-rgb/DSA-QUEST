import type { Difficulty, Question, World } from '../content/types.ts';

export const DIFF_TIMES: Record<Difficulty, number> = {
  easy: 20,
  medium: 35,
  hard: 55,
};

export const URGENT_AT: Record<Difficulty, number> = {
  easy: 7,
  medium: 10,
  hard: 15,
};

export function getTimerSeconds(difficulty: Difficulty): number {
  return DIFF_TIMES[difficulty];
}

export function getUrgentThreshold(difficulty: Difficulty): number {
  return URGENT_AT[difficulty];
}

export function getLevelDifficulty(questions: Question[]): Difficulty {
  if (questions.length === 0) return 'medium';
  const rank: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 };
  return questions.reduce<Difficulty>(
    (best, q) => (rank[q.difficulty] > rank[best] ? q.difficulty : best),
    'easy',
  );
}

export function calculateAnswerPoints(timeLeft: number): number {
  return Math.max(10, timeLeft * 3);
}

export function calculateAccuracy(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

export function calculateStars(correct: number, total: number): number {
  if (correct <= 0 || total <= 0) return 0;
  const acc = calculateAccuracy(correct, total);
  if (acc >= 90) return 3;
  if (acc >= 60) return 2;
  if (acc >= 30) return 1;
  return 0;
}

export function calculateRunXp(correct: number, stars: number): number {
  if (correct <= 0 || stars <= 0) return 0;
  const starBonus = stars === 3 ? 30 : stars === 2 ? 15 : 5;
  return correct * 20 + starBonus;
}

export function calculateXpDelta(runXp: number, prevBestXp: number): number {
  return Math.max(0, runXp - prevBestXp);
}

export function calculatePlayerLevel(xp: number): number {
  return Math.floor(Math.max(0, xp) / 100) + 1;
}

export function isWorldUnlocked(world: World, xp: number): boolean {
  return xp >= world.unlock;
}

export function getResultTitleIndex(stars: number, accuracy: number): number {
  return Math.min(stars + (accuracy === 100 ? 1 : 0), 4);
}
