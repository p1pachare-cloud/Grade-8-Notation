import {
  parseDecimal,
  fromScientific,
  equals,
  isNormalizedCoefficient,
} from './notationMath.js';

/**
 * Compare learner input against question.answer.
 * Returns { isCorrect, status: 'correct'|'almost'|'wrong', feedback? }
 */
export function checkAnswer(question, input) {
  const ans = question.answer;

  if (ans.kind === 'sci') {
    if (typeof input === 'string') {
      // MCQ option string e.g. "3.2 × 10⁵"
      const correctStr = question.correctDisplay;
      const isMatch = input.trim() === correctStr;
      return { isCorrect: isMatch, status: isMatch ? 'correct' : 'wrong' };
    }
    const coefStr = String(input?.coefficient ?? '').trim();
    const expVal = Number(input?.exponent);
    if (!coefStr || Number.isNaN(expVal)) {
      return { isCorrect: false, status: 'wrong' };
    }
    try {
      const userVal = fromScientific(coefStr, expVal);
      const targetVal = fromScientific(ans.coefficient, ans.exponent);
      if (equals(userVal, targetVal)) {
        if (isNormalizedCoefficient(coefStr)) {
          return { isCorrect: true, status: 'correct' };
        }
        return {
          isCorrect: false,
          status: 'almost',
          feedback: 'Almost! Your value is right, but the coefficient must be between 1 and 10 (1 ≤ a < 10).',
        };
      }
      return { isCorrect: false, status: 'wrong' };
    } catch {
      return { isCorrect: false, status: 'wrong' };
    }
  }

  if (ans.kind === 'ordinary') {
    try {
      const userVal = parseDecimal(String(input));
      const targetVal = parseDecimal(String(ans.value));
      const isMatch = equals(userVal, targetVal);
      return { isCorrect: isMatch, status: isMatch ? 'correct' : 'wrong' };
    } catch {
      return { isCorrect: false, status: 'wrong' };
    }
  }

  if (ans.kind === 'text') {
    const isMatch = String(input).trim() === String(ans.value).trim();
    return { isCorrect: isMatch, status: isMatch ? 'correct' : 'wrong' };
  }

  if (ans.kind === 'order') {
    const arr = Array.isArray(input) ? input : [];
    const isMatch =
      arr.length === ans.ids.length && arr.every((id, idx) => id === ans.ids[idx]);
    return { isCorrect: isMatch, status: isMatch ? 'correct' : 'wrong' };
  }

  if (ans.kind === 'bool') {
    if (ans.value === true) {
      const isMatch = input?.isValid === true;
      return { isCorrect: isMatch, status: isMatch ? 'correct' : 'wrong' };
    }
    if (input?.isValid !== false) {
      return { isCorrect: false, status: 'wrong' };
    }
    if (!ans.fix) return { isCorrect: true, status: 'correct' };
    try {
      const coefStr = String(input?.fix?.coefficient ?? '').trim();
      const expVal = Number(input?.fix?.exponent);
      const userVal = fromScientific(coefStr, expVal);
      const targetVal = fromScientific(ans.fix.coefficient, ans.fix.exponent);
      if (equals(userVal, targetVal) && isNormalizedCoefficient(coefStr)) {
        return { isCorrect: true, status: 'correct' };
      }
      return {
        isCorrect: false,
        status: 'almost',
        feedback: 'Good catch — it is not in scientific notation! Now adjust the coefficient to be between 1 and 10 and update the exponent.',
      };
    } catch {
      return { isCorrect: false, status: 'wrong' };
    }
  }

  return { isCorrect: false, status: 'wrong' };
}

