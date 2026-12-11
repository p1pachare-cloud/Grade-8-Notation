import { formatSci, toSup } from '../utils/notationMath.js';
import { shuffle } from '../utils/rng.js';

export function buildSciDistractors(sci) {
  const c = sci.coefficient;
  const e = sci.exponent;
  const numC = parseFloat(c);
  const shiftedC = numC < 10 ? String(Number((numC * 10).toPrecision(4))) : c;
  return [
    formatSci({ coefficient: c, exponent: e + 1 }),
    formatSci({ coefficient: c, exponent: e - 1 }),
    formatSci({ coefficient: c, exponent: -e }),
    formatSci({ coefficient: shiftedC, exponent: e - 1 }),
    formatSci({ coefficient: c, exponent: e + 2 }),
  ];
}

export function buildOptions(rng, question) {
  if (question.options && question.options.length === 4) {
    return shuffle(rng, question.options);
  }
  const correctStr =
    question.answer.kind === 'sci'
      ? formatSci(question.answer)
      : String(question.answer.value);

  const pool = (question.distractors || [])
    .map((d) => String(d))
    .filter((d) => d && d !== correctStr);

  const unique = [];
  for (const d of pool) {
    if (!unique.includes(d)) unique.push(d);
    if (unique.length === 3) break;
  }

  let pad = 1;
  while (unique.length < 3) {
    const candidate = `${correctStr} (${pad++})`;
    if (!unique.includes(candidate)) unique.push(candidate);
  }

  return shuffle(rng, [correctStr, ...unique]);
}

export function indexDistractors(base, exp) {
  const b = base < 0 ? `(${base})` : `${base}`;
  return [
    `${exp}${toSup(Math.abs(base))}`,
    `${base} × ${exp}`,
    `${b}${toSup(exp - 1)}`,
    `${b}${toSup(exp + 1)}`,
  ];
}

