import type {
  AchievementId,
  MistakeEntry,
  ReviewItem,
  TopicStat,
} from '../engine/review.ts';
import { calculatePlayerLevel, calculateRunXp, calculateStars } from '../engine/scoring.ts';

export const SAVE_PREFIX = 'dsaquest:save:';
export const LEADERBOARD_KEY = 'dsaquest:leaderboard';
export const SAVE_VERSION = 2;

export type VtuScheme = '2022' | '2025';

export type CompletedLevel = {
  stars: number;
  score: number;
  bestXp: number;
};

export type SaveData = {
  version: number;
  player: string;
  xp: number;
  level: number;
  hearts: number;
  streak: number;
  completed: Record<string, CompletedLevel>;
  scheme: VtuScheme | null;
  dailyStreak: number;
  lastStudyDate: string | null;
  mistakes: Record<string, MistakeEntry>;
  reviews: Record<string, ReviewItem>;
  topicStats: Record<string, TopicStat>;
  achievements: AchievementId[];
};

export type LeaderboardEntry = {
  name: string;
  xp: number;
  worlds: number;
};

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  key(index: number): string | null;
  readonly length: number;
}

export function safeJsonParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed === null || parsed === undefined ? fallback : (parsed as T);
  } catch {
    return fallback;
  }
}

export function listStorageKeys(storage: StorageLike): string[] {
  const keys: string[] = [];
  for (let i = 0; i < storage.length; i++) {
    const k = storage.key(i);
    if (k !== null) keys.push(k);
  }
  return keys;
}

export function computeLegacyBestXp(stars: number, qCount = 3): number {
  if (!stars || stars < 1) return 0;
  const approxCorrect = stars === 3 ? qCount : stars === 2 ? Math.ceil(qCount * 0.6) : 1;
  return calculateRunXp(approxCorrect, calculateStars(approxCorrect, qCount) || stars);
}

export function createEmptySave(player: string): SaveData {
  return {
    version: SAVE_VERSION,
    player,
    xp: 0,
    level: 1,
    hearts: 3,
    streak: 0,
    completed: {},
    scheme: null,
    dailyStreak: 0,
    lastStudyDate: null,
    mistakes: {},
    reviews: {},
    topicStats: {},
    achievements: [],
  };
}

export function normalizeSaveData(
  raw: unknown,
  fallbackName: string,
  levelQuestionCount: (key: string) => number = () => 3,
): SaveData {
  const data = raw && typeof raw === 'object' && !Array.isArray(raw)
    ? (raw as Record<string, unknown>)
    : {};

  const completed: Record<string, CompletedLevel> = {};
  if (data.completed && typeof data.completed === 'object' && !Array.isArray(data.completed)) {
    for (const [k, v] of Object.entries(data.completed as Record<string, unknown>)) {
      if (!v || typeof v !== 'object') continue;
      const entry = v as Record<string, unknown>;
      const stars = Number(entry.stars) || 0;
      if (stars < 1) continue;
      const qCount = levelQuestionCount(k);
      const bestXp = typeof entry.bestXp === 'number'
        ? entry.bestXp
        : computeLegacyBestXp(stars, qCount);
      completed[k] = {
        stars,
        score: Number(entry.score) || 0,
        bestXp,
      };
    }
  }

  const xp = Math.max(0, Number(data.xp) || 0);
  const player = typeof data.player === 'string' && data.player.trim()
    ? data.player.trim()
    : fallbackName;

  const scheme: VtuScheme | null =
    data.scheme === '2022' || data.scheme === '2025' ? data.scheme : null;

  const mistakes =
    data.mistakes && typeof data.mistakes === 'object' && !Array.isArray(data.mistakes)
      ? (data.mistakes as Record<string, MistakeEntry>)
      : {};

  const reviews =
    data.reviews && typeof data.reviews === 'object' && !Array.isArray(data.reviews)
      ? (data.reviews as Record<string, ReviewItem>)
      : {};

  const topicStats =
    data.topicStats && typeof data.topicStats === 'object' && !Array.isArray(data.topicStats)
      ? (data.topicStats as Record<string, TopicStat>)
      : {};

  const achievements = Array.isArray(data.achievements)
    ? (data.achievements.filter((a) => typeof a === 'string') as AchievementId[])
    : [];

  return {
    version: SAVE_VERSION,
    player,
    xp,
    level: calculatePlayerLevel(xp),
    hearts: 3,
    streak: Math.max(0, Number(data.streak) || 0),
    completed,
    scheme,
    dailyStreak: Math.max(0, Number(data.dailyStreak) || 0),
    lastStudyDate: typeof data.lastStudyDate === 'string' ? data.lastStudyDate : null,
    mistakes,
    reviews,
    topicStats,
    achievements,
  };
}

export function migrateLegacyStorage(
  storage: StorageLike,
  levelQuestionCount?: (key: string) => number,
): void {
  const legacyLbRaw = storage.getItem('dsaquest_leaderboard');
  if (legacyLbRaw !== null) {
    const legacyLb = safeJsonParse<unknown>(legacyLbRaw, null);
    if (Array.isArray(legacyLb) && !storage.getItem(LEADERBOARD_KEY)) {
      storage.setItem(LEADERBOARD_KEY, JSON.stringify(legacyLb));
    }
    storage.removeItem('dsaquest_leaderboard');
  }

  const legacyKeys = listStorageKeys(storage).filter(
    (k) => k.startsWith('dsaquest_') && k !== 'dsaquest_leaderboard',
  );

  for (const oldKey of legacyKeys) {
    const slug = oldKey.slice('dsaquest_'.length);
    if (!slug) {
      storage.removeItem(oldKey);
      continue;
    }
    const parsed = safeJsonParse<unknown>(storage.getItem(oldKey), null);
    const newKey = SAVE_PREFIX + slug;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      if (!storage.getItem(newKey)) {
        const normalized = normalizeSaveData(parsed, slug, levelQuestionCount);
        storage.setItem(newKey, JSON.stringify(normalized));
      }
    }
    storage.removeItem(oldKey);
  }
}

export function loadPlayerSave(
  storage: StorageLike,
  name: string,
  levelQuestionCount?: (key: string) => number,
): SaveData | null {
  const raw = storage.getItem(SAVE_PREFIX + name.trim().toLowerCase());
  const parsed = safeJsonParse<unknown>(raw, null);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
  return normalizeSaveData(parsed, name.trim(), levelQuestionCount);
}

export function savePlayerSave(storage: StorageLike, data: SaveData): void {
  const key = SAVE_PREFIX + data.player.trim().toLowerCase();
  storage.setItem(key, JSON.stringify({ ...data, version: SAVE_VERSION }));
}

export function getSavedPlayers(
  storage: StorageLike,
  levelQuestionCount?: (key: string) => number,
): SaveData[] {
  const players: SaveData[] = [];
  for (const k of listStorageKeys(storage)) {
    if (!k.startsWith(SAVE_PREFIX)) continue;
    const parsed = safeJsonParse<unknown>(storage.getItem(k), null);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      players.push(normalizeSaveData(parsed, k.slice(SAVE_PREFIX.length), levelQuestionCount));
    }
  }
  players.sort((a, b) => b.xp - a.xp);
  return players;
}

export function readLeaderboard(storage: StorageLike): LeaderboardEntry[] {
  const raw = safeJsonParse<unknown>(storage.getItem(LEADERBOARD_KEY), []);
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((e): e is Record<string, unknown> => Boolean(e && typeof e === 'object'))
    .map((e) => ({
      name: typeof e.name === 'string' ? e.name : 'Unknown',
      xp: Number(e.xp) || 0,
      worlds: Number(e.worlds) || 0,
    }));
}

export function updateLeaderboardEntry(
  storage: StorageLike,
  entry: LeaderboardEntry,
): LeaderboardEntry[] {
  const lb = readLeaderboard(storage);
  const existing = lb.find((e) => e.name.toLowerCase() === entry.name.toLowerCase());
  if (existing) {
    existing.xp = Math.max(existing.xp, entry.xp);
    existing.worlds = entry.worlds;
  } else {
    lb.push({ ...entry });
  }
  lb.sort((a, b) => b.xp - a.xp);
  const top = lb.slice(0, 20);
  storage.setItem(LEADERBOARD_KEY, JSON.stringify(top));
  return top;
}

export function exportSaveJson(data: SaveData): string {
  return JSON.stringify({ ...data, version: SAVE_VERSION }, null, 2);
}

export function importSaveJson(
  raw: string,
  levelQuestionCount?: (key: string) => number,
): SaveData | null {
  const parsed = safeJsonParse<unknown>(raw, null);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
  const obj = parsed as Record<string, unknown>;
  if (typeof obj.player !== 'string' || !obj.player.trim()) return null;
  return normalizeSaveData(obj, obj.player.trim(), levelQuestionCount);
}
