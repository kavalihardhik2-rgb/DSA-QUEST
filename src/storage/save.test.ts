import { describe, expect, it } from 'vitest';
import {
  createEmptySave,
  exportSaveJson,
  getSavedPlayers,
  importSaveJson,
  LEADERBOARD_KEY,
  loadPlayerSave,
  migrateLegacyStorage,
  readLeaderboard,
  SAVE_PREFIX,
  SAVE_VERSION,
  savePlayerSave,
  type StorageLike,
} from './save.ts';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k)! : null),
    setItem: (k, v) => {
      map.set(k, String(v));
    },
    removeItem: (k) => {
      map.delete(k);
    },
    key: (i) => Array.from(map.keys())[i] ?? null,
    get length() {
      return map.size;
    },
  };
}

describe('storage and migration', () => {
  it('migrates legacy saves and leaderboard without key collisions', () => {
    const storage = createMemoryStorage({
      dsaquest_leaderboard: JSON.stringify([{ name: 'Arjun', xp: 300, worlds: 2 }]),
      dsaquest_arjun: JSON.stringify({
        player: 'Arjun',
        xp: 150,
        completed: { 'w1-0': { stars: 3, score: 120 }, 'w1-1': { stars: 0, score: 0 } },
      }),
      dsaquest_corrupt: '{not-json',
    });

    migrateLegacyStorage(storage);

    expect(storage.getItem('dsaquest_leaderboard')).toBeNull();
    expect(storage.getItem('dsaquest_arjun')).toBeNull();
    expect(storage.getItem('dsaquest_corrupt')).toBeNull();

    const lb = readLeaderboard(storage);
    expect(lb).toHaveLength(1);
    expect(lb[0].name).toBe('Arjun');

    const arjun = loadPlayerSave(storage, 'Arjun');
    expect(arjun).not.toBeNull();
    expect(arjun!.version).toBe(SAVE_VERSION);
    expect(arjun!.xp).toBe(150);
    expect(arjun!.completed['w1-0']?.bestXp).toBe(90);
    expect(arjun!.completed['w1-1']).toBeUndefined();
  });

  it('keeps a player named "leaderboard" separate from leaderboard data', () => {
    const storage = createMemoryStorage({
      [LEADERBOARD_KEY]: JSON.stringify([{ name: 'Top', xp: 500, worlds: 3 }]),
    });

    savePlayerSave(storage, {
      ...createEmptySave('leaderboard'),
      xp: 40,
    });

    expect(storage.getItem(`${SAVE_PREFIX}leaderboard`)).not.toBeNull();
    expect(readLeaderboard(storage)[0].name).toBe('Top');
    expect(getSavedPlayers(storage)).toHaveLength(1);
  });

  it('handles corrupt JSON and supports export/import', () => {
    const storage = createMemoryStorage({
      [`${SAVE_PREFIX}broken`]: '{bad',
      [LEADERBOARD_KEY]: '{bad',
    });
    expect(loadPlayerSave(storage, 'broken')).toBeNull();
    expect(readLeaderboard(storage)).toEqual([]);

    const exported = exportSaveJson({
      ...createEmptySave('Maya'),
      xp: 120,
      level: 2,
      streak: 1,
      completed: { 'w1-0': { stars: 3, score: 150, bestXp: 90 } },
    });
    const imported = importSaveJson(exported);
    expect(imported?.player).toBe('Maya');
    expect(imported?.xp).toBe(120);
    expect(importSaveJson('{bad')).toBeNull();
  });
});
