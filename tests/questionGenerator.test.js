import { describe, it, expect } from 'vitest';
import { WORLDS } from '../src/data/worlds.js';
import { generateWorld, validateQuestion } from '../src/utils/questionGenerator.js';
import { deriveSeed } from '../src/utils/rng.js';

describe('questionGenerator across 10 worlds', () => {
  it('generates 100 valid unique questions per session across 50 seeds', () => {
    for (let s = 1; s <= 50; s++) {
      const sessionSeed = s * 9876543;
      const used = new Set();
      let total = 0;

      for (const world of WORLDS) {
        const seed = deriveSeed(sessionSeed, world.id, 0);
        const qs = generateWorld(world, seed, used);
        expect(qs).toHaveLength(10);
        for (const q of qs) {
          expect(validateQuestion(q)).toBe(true);
          expect(q.spokenText.length).toBeGreaterThan(0);
          if (q.inputMode === 'mcq') {
            expect(q.options).toHaveLength(4);
            expect(new Set(q.options).size).toBe(4);
          }
          total++;
        }
      }
      expect(total).toBe(100);
    }
  });

  it('reproduces identical questions for the same seed and different for another', () => {
    const q1 = generateWorld(WORLDS[2], deriveSeed(12345, 2, 0), new Set());
    const q2 = generateWorld(WORLDS[2], deriveSeed(12345, 2, 0), new Set());
    const q3 = generateWorld(WORLDS[2], deriveSeed(99999, 2, 0), new Set());

    expect(q1.map((q) => q.signature)).toEqual(q2.map((q) => q.signature));
    expect(q1.map((q) => q.signature)).not.toEqual(q3.map((q) => q.signature));
  });
});

