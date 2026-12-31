import { describe, expect, it } from 'vitest';
import { QUESTIONS, WORLDS } from './index.ts';

describe('question bank integrity', () => {
  it('has at least 8 questions per level (320+ total), ~1/3 with code, and all 5 question types', () => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(320);
    const worldIds = new Set(WORLDS.map((w) => w.id));
    const ids = new Set<string>();
    const perLevel = new Map<string, number>();
    const types = new Set<string>();
    let withCode = 0;

    for (const q of QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(worldIds.has(q.world)).toBe(true);
      expect(q.level).toBeGreaterThanOrEqual(1);
      expect(q.level).toBeLessThanOrEqual(5);
      expect(q.explanation.trim().length).toBeGreaterThan(0);

      types.add(q.type);
      if (q.code && q.code.trim().length > 0) withCode++;

      const key = `${q.world}-${q.level}`;
      perLevel.set(key, (perLevel.get(key) || 0) + 1);

      if (q.options) {
        const optIds = new Set(q.options.map((o) => o.id));
        const optTexts = new Set(q.options.map((o) => o.text.trim().toLowerCase()));
        expect(optIds.size).toBe(q.options.length);
        expect(optTexts.size).toBe(q.options.length);

        const ansList = Array.isArray(q.answer) ? q.answer : [q.answer];
        for (const a of ansList) {
          expect(optIds.has(a)).toBe(true);
        }
      }
    }

    for (const w of WORLDS) {
      for (let l = 1; l <= w.levels; l++) {
        expect(perLevel.get(`${w.id}-${l}`) || 0).toBeGreaterThanOrEqual(8);
      }
    }

    expect(withCode).toBeGreaterThanOrEqual(Math.floor(QUESTIONS.length / 3));
    expect(Array.from(types).sort()).toEqual(['fill', 'mcq', 'order', 'output', 'trace']);
  });
});
