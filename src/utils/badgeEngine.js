export const BADGES = [
  {
    id: 'curious_explorer',
    label: '🔭 Curious Explorer',
    description: 'Complete Wonder & Story phases',
    test: (s) => Boolean(s.phaseComplete?.wonder && s.phaseComplete?.story),
  },
  {
    id: 'decimal_hopper',
    label: '🦘 Decimal Hopper',
    description: 'Complete Station A: Decimal Hopper',
    test: (s) => Boolean(s.simStations?.[0]?.checkPassed),
  },
  {
    id: 'notation_forger',
    label: '⚒️ Notation Forger',
    description: 'Complete all 3 Simulation stations',
    test: (s) => Array.isArray(s.simStations) && s.simStations.every((x) => x.checkPassed),
  },
  {
    id: 'notation_champion',
    label: '🏆 Notation Champion',
    description: 'Score ≥ 80% across at least 5 Practice worlds',
    test: (s) => {
      const p = (s.worldScores || []).filter((x) => x != null);
      return p.length >= 5 && p.reduce((a, b) => a + b, 0) / (p.length * 10) >= 0.8;
    },
  },
  {
    id: 'perfect_orbit',
    label: '💎 Perfect Orbit',
    description: 'Score 10/10 in any Practice world',
    test: (s) => (s.worldScores || []).some((x) => x === 10),
  },
  {
    id: 'streak_star',
    label: '🔥 Streak Star',
    description: 'Reach a streak of 10 correct answers in a row',
    test: (s) => (s.maxStreak || 0) >= 10,
  },
  {
    id: 'tiny_titan',
    label: '🔬 Tiny Titan',
    description: 'Solve 5 questions involving negative exponents',
    test: (s) => (s.negativeExpCorrect || 0) >= 5,
  },
  {
    id: 'cosmic_master',
    label: '🌌 Cosmic Scale Master',
    description: 'Complete all phases of the journey',
    test: (s) =>
      Boolean(
        s.phaseComplete?.wonder &&
        s.phaseComplete?.story &&
        s.phaseComplete?.simulate &&
        s.phaseComplete?.practice
      ),
  },
];

export const checkNewBadges = (state) =>
  BADGES.filter((b) => !(state.badges || []).includes(b.id) && b.test(state)).map((b) => b.id);

