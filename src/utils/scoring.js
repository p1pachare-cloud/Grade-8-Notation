export function calcXP(attempt, hintUsed, streakBefore) {
  const base = hintUsed ? 5 : attempt === 1 ? 10 : attempt === 2 ? 7 : 0;
  const bonus = streakBefore + 1 >= 5 && base > 0 ? 5 : 0;
  return base + bonus;
}

export const starsFor = (correct) =>
  correct >= 10 ? 3 : correct >= 8 ? 2 : correct >= 6 ? 1 : 0;

export const calcTotalStars = (scores) =>
  scores.reduce((s, c) => s + (c == null ? 0 : starsFor(c)), 0);

export const isWorldUnlocked = (scores, w) =>
  w === 0 || (scores[w - 1] ?? 0) >= 6;

export function getExplorerTitle(xp) {
  if (xp >= 700) return 'Galactic Scale Commander';
  if (xp >= 450) return 'Cosmic Notation Master';
  if (xp >= 250) return 'Order of Magnitude Navigator';
  if (xp >= 100) return 'Power-of-Ten Cadet';
  return 'Science Squad Explorer';
}

