import { describe, expect, it } from 'vitest';
import { WORLDS } from '../content/worlds.ts';
import {
  calculateAccuracy,
  calculatePlayerLevel,
  calculateRunXp,
  calculateStars,
  calculateXpDelta,
  getResultTitleIndex,
  isWorldUnlocked,
} from './scoring.ts';

describe('scoring engine', () => {
  it('awards 0 stars and 0 XP for 0 correct answers', () => {
    expect(calculateStars(0, 3)).toBe(0);
    expect(calculateRunXp(0, 0)).toBe(0);
  });

  it('calculates stars and run XP accurately', () => {
    expect(calculateAccuracy(2, 3)).toBe(67);
    expect(calculateStars(2, 3)).toBe(2);
    expect(calculateRunXp(2, 2)).toBe(55);

    expect(calculateStars(3, 3)).toBe(3);
    expect(calculateRunXp(3, 3)).toBe(90);
  });

  it('awards XP only for improvement over previous best', () => {
    expect(calculateXpDelta(55, 0)).toBe(55);
    expect(calculateXpDelta(25, 55)).toBe(0);
    expect(calculateXpDelta(90, 55)).toBe(35);
  });

  it('returns index 4 ("Perfect!") for 3 stars and 100% accuracy', () => {
    expect(getResultTitleIndex(3, 100)).toBe(4);
    expect(getResultTitleIndex(2, 67)).toBe(2);
    expect(getResultTitleIndex(0, 0)).toBe(0);
  });

  it('checks world unlocks by XP thresholds', () => {
    expect(calculatePlayerLevel(0)).toBe(1);
    expect(calculatePlayerLevel(250)).toBe(3);
    expect(isWorldUnlocked(WORLDS[0], 0)).toBe(true);
    expect(isWorldUnlocked(WORLDS[1], 99)).toBe(false);
    expect(isWorldUnlocked(WORLDS[1], 100)).toBe(true);
  });
});
