import {
  fromScientific,
  toScientific,
  toOrdinary,
  multiply,
  divide,
  compare,
  isNormalizedCoefficient,
  intPow,
  toSup,
  formatSci,
  roundSig,
} from './notationMath.js';
import { mulberry32, randInt, pick, shuffle } from './rng.js';
import { buildOptions, buildSciDistractors, indexDistractors } from './distractors.js';
import { toSpoken } from './speech.js';
import { CONTEXT_POOLS } from '../data/contextPools.js';

const DIFF_LARGE = {
  1: { exp: [3, 6], coefDp: [0, 1] },
  2: { exp: [6, 12], coefDp: [1, 2] },
  3: { exp: [12, 22], coefDp: [2, 3] },
};

const DIFF_SMALL = {
  1: { exp: [-3, -1], coefDp: [0, 1] },
  2: { exp: [-7, -3], coefDp: [1, 2] },
  3: { exp: [-11, -6], coefDp: [1, 2] },
};

function makeRandomSci(rng, expMin, expMax, dpMin, dpMax) {
  const n = randInt(rng, expMin, expMax);
  const dp = randInt(rng, dpMin, dpMax);
  const first = String(randInt(rng, 1, 9));
  const rest = Array.from({ length: dp }, () => randInt(rng, 0, 9)).join('');
  const rawCoef = dp ? `${first}.${rest}` : first;
  const val = fromScientific(rawCoef, n);
  return { value: val, sci: toScientific(val) };
}

// T1: index_form (LO1)
function genIndexForm(rng, difficulty, ctx) {
  const name = pick(rng, ctx.names);
  const base = difficulty === 3 && rng() < 0.4 ? randInt(rng, -5, -2) : randInt(rng, 2, 12);
  const exp = randInt(rng, 3, 7);
  const baseStr = base < 0 ? `(${base})` : `${base}`;
  const product = Array.from({ length: exp }, () => baseStr).join(' × ');
  const correct = `${baseStr}${toSup(exp)}`;

  return {
    type: 'index_form',
    inputMode: 'mcq',
    difficulty,
    questionText: `${name} writes ${product}. Which expression shows this in index notation?`,
    answer: { kind: 'text', value: correct },
    distractors: indexDistractors(base, exp),
    hint1: `Count how many times ${baseStr} is multiplied by itself.`,
    hint2: `The base is ${baseStr}, and the exponent is the count of factors (${exp}).`,
    explanation: `${baseStr} is multiplied ${exp} times, so its index form is ${correct}.`,
    visual: 'notation_card',
    tags: [],
    signature: `T1|${base}|${exp}`,
  };
}

// T2: evaluate_power (LO2)
function genEvaluatePower(rng, difficulty) {
  let base, exp;
  if (difficulty === 1) {
    base = randInt(rng, 2, 9);
    exp = randInt(rng, 2, 4);
  } else if (difficulty === 2 && rng() < 0.35) {
    base = randInt(rng, 2, 25);
    exp = 0;
  } else {
    base = rng() < 0.5 ? randInt(rng, -6, -2) : randInt(rng, 2, 10);
    exp = randInt(rng, 2, 5);
  }
  const result = intPow(base, exp);
  const baseDisplay = base < 0 ? `(${base})` : `${base}`;
  return {
    type: 'evaluate_power',
    inputMode: 'number_pad',
    difficulty,
    questionText: `Evaluate ${baseDisplay}${toSup(exp)}.`,
    answer: { kind: 'ordinary', value: result },
    hint1: exp === 0 ? 'Any non-zero number raised to the power of 0 equals 1.' : `Multiply ${baseDisplay} by itself ${exp} times.`,
    hint2: base < 0
      ? `Watch the negative sign! An even exponent gives a positive result; an odd exponent gives a negative result.`
      : `Step by step: ${Array.from({ length: exp }, () => base).join(' × ')} = ${result}.`,
    explanation: `${baseDisplay}${toSup(exp)} = ${result}.`,
    visual: 'notation_card',
    tags: [],
    signature: `T2|${base}|${exp}`,
  };
}

// T3: zero_negative_exp (LO3, LO4)
function genZeroNegativeExp(rng, difficulty) {
  const mode = rng() < 0.65 ? 'pow10' : rng() < 0.85 ? 'frac2' : 'zero';
  if (mode === 'pow10') {
    const n = randInt(rng, 1, difficulty === 1 ? 4 : 6);
    const val = fromScientific('1', -n);
    const dec = toOrdinary(val);
    return {
      type: 'zero_negative_exp',
      inputMode: 'mcq',
      difficulty,
      questionText: `What is 10${toSup(-n)} written as an ordinary decimal?`,
      answer: { kind: 'text', value: dec },
      distractors: [
        toOrdinary(fromScientific('1', -(n + 1))),
        toOrdinary(fromScientific('1', -(n - 1))),
        `-${toOrdinary(fromScientific('1', n))}`,
        toOrdinary(fromScientific('1', n)),
      ],
      hint1: `A negative exponent means 1 divided by 10${toSup(n)}.`,
      hint2: `Move the decimal point ${n} place${n > 1 ? 's' : ''} left from 1.0.`,
      explanation: `10${toSup(-n)} = 1 / 10${toSup(n)} = ${dec}.`,
      visual: 'place_value',
      tags: ['negative_exp'],
      signature: `T3|10|-${n}`,
    };
  }
  if (mode === 'frac2') {
    const n = randInt(rng, 1, 4);
    const denom = intPow(2, n);
    const ans = `1/${denom}`;
    return {
      type: 'zero_negative_exp',
      inputMode: 'mcq',
      difficulty,
      questionText: `Which fraction is equal to 2${toSup(-n)}?`,
      answer: { kind: 'text', value: ans },
      distractors: [`-${denom}`, `1/${2 * n}`, `${denom}`, `-1/${denom}`],
      hint1: `Remember: a${toSup(-n)} = 1 / a${toSup(n)}.`,
      hint2: `First find 2${toSup(n)} = ${denom}, then put 1 over it.`,
      explanation: `2${toSup(-n)} = 1 / 2${toSup(n)} = ${ans}.`,
      visual: 'notation_card',
      tags: ['negative_exp'],
      signature: `T3|2|-${n}`,
    };
  }
  const base = randInt(rng, 3, 99);
  return {
    type: 'zero_negative_exp',
    inputMode: 'mcq',
    difficulty,
    questionText: `What is the value of ${base}⁰?`,
    answer: { kind: 'text', value: '1' },
    distractors: ['0', String(base), `1/${base}`, '-1'],
    hint1: `Think about the quotient law: ${base}² ÷ ${base}² = ${base}⁰.`,
    hint2: `Any non-zero number divided by itself is 1.`,
    explanation: `For any non-zero number a, a⁰ = 1. So ${base}⁰ = 1.`,
    visual: 'notation_card',
    tags: [],
    signature: `T3|0|${base}`,
  };
}

// T4: to_sci_large (LO5)
function genToSciLarge(rng, difficulty, ctx) {
  const cfg = DIFF_LARGE[difficulty] || DIFF_LARGE[2];
  const { value, sci } = makeRandomSci(rng, cfg.exp[0], cfg.exp[1], cfg.coefDp[0], cfg.coefDp[1]);
  const scene = pick(rng, ctx.largeCountScenes);
  const name = pick(rng, ctx.names);
  const ord = toOrdinary(value);
  const questionText =
    scene.replace('{name}', name).replace('{v}', ord) +
    ' Write this number in scientific notation.';

  return {
    type: 'to_sci_large',
    inputMode: 'notation_pad',
    difficulty,
    questionText,
    answer: { kind: 'sci', ...sci },
    correctDisplay: formatSci(sci),
    hint1: 'Move the decimal point left until only one non-zero digit sits in front of it.',
    hint2: `Count the hops: ${ord} needs ${sci.exponent} hops to the left.`,
    explanation: `${ord} = ${formatSci(sci)} because the decimal point hops ${sci.exponent} places to the left.`,
    visual: 'place_value',
    tags: [],
    signature: `T4|${sci.coefficient}|${sci.exponent}`,
  };
}

// T5: to_sci_small (LO6)
function genToSciSmall(rng, difficulty, ctx) {
  const cfg = DIFF_SMALL[difficulty] || DIFF_SMALL[2];
  const { value, sci } = makeRandomSci(rng, cfg.exp[0], cfg.exp[1], cfg.coefDp[0], cfg.coefDp[1]);
  const scene = pick(rng, ctx.smallScenes);
  const name = pick(rng, ctx.names);
  const ord = toOrdinary(value);
  const questionText =
    scene.replace('{name}', name).replace('{v}', ord) +
    ' Write this number in scientific notation.';

  return {
    type: 'to_sci_small',
    inputMode: 'notation_pad',
    difficulty,
    questionText,
    answer: { kind: 'sci', ...sci },
    correctDisplay: formatSci(sci),
    hint1: 'Move the decimal point right until one non-zero digit is in front of it. Tiny numbers have negative exponents!',
    hint2: `Count the hops to the right: ${Math.abs(sci.exponent)} hops, so the exponent is ${sci.exponent}.`,
    explanation: `${ord} = ${formatSci(sci)} because the decimal point hops ${Math.abs(sci.exponent)} places to the right.`,
    visual: 'place_value',
    tags: ['negative_exp'],
    signature: `T5|${sci.coefficient}|${sci.exponent}`,
  };
}

// T6: to_ordinary (LO7, LO11)
function genToOrdinary(rng, difficulty, ctx) {
  const isNeg = rng() < 0.5;
  const expRange = isNeg
    ? (difficulty === 1 ? [-3, -1] : [-6, -2])
    : (difficulty === 1 ? [2, 5] : [4, 8]);
  const { value, sci } = makeRandomSci(rng, expRange[0], expRange[1], 0, 2);
  const useE = difficulty >= 2 && rng() < 0.5;
  const name = pick(rng, ctx.names);
  const ord = toOrdinary(value);
  const shown = useE ? `${sci.coefficient}E${sci.exponent}` : formatSci(sci);
  const prompt = useE
    ? `${name}'s calculator shows ${shown}. Write this as an ordinary number.`
    : `Convert ${shown} into ordinary notation.`;

  return {
    type: 'to_ordinary',
    inputMode: 'number_pad',
    difficulty,
    questionText: prompt,
    answer: { kind: 'ordinary', value: ord.replace(/,/g, '') },
    hint1: isNeg
      ? 'A negative exponent moves the decimal point to the left (smaller than 1).'
      : 'A positive exponent moves the decimal point to the right (larger number).',
    hint2: `Move the decimal point ${Math.abs(sci.exponent)} place${Math.abs(sci.exponent) > 1 ? 's' : ''} ${isNeg ? 'left' : 'right'} from ${sci.coefficient}.`,
    explanation: `${shown} = ${ord}.`,
    visual: useE ? 'calculator' : 'place_value',
    tags: [
      ...(isNeg ? ['negative_exp'] : []),
      ...(useE ? ['e_notation'] : []),
    ],
    signature: `T6|${sci.coefficient}|${sci.exponent}|${useE ? 'E' : 'S'}`,
  };
}

// T7: valid_or_fix (LO8)
function genValidOrFix(rng, difficulty) {
  const isValid = rng() < 0.45;
  const exp = randInt(rng, -5, 8);
  if (isValid) {
    const { sci } = makeRandomSci(rng, exp, exp, 1, 2);
    const shown = formatSci(sci);
    return {
      type: 'valid_or_fix',
      inputMode: 'true_false_fix',
      difficulty,
      questionText: `Is ${shown} written in valid scientific notation (standard form)?`,
      answer: { kind: 'bool', value: true },
      hint1: 'Check two rules: is the coefficient between 1 and 10 (1 ≤ a < 10), and is the base 10?',
      hint2: `${sci.coefficient} is ≥ 1 and < 10, and it multiplies a power of 10.`,
      explanation: `Yes! ${shown} is valid scientific notation because 1 ≤ ${sci.coefficient} < 10.`,
      visual: 'notation_card',
      tags: exp < 0 ? ['negative_exp'] : [],
      signature: `T7|valid|${sci.coefficient}|${sci.exponent}`,
    };
  }

  // Invalid: either >= 10 (e.g. 23 × 10⁴) or < 1 (e.g. 0.45 × 10⁻²)
  const tooBig = rng() < 0.55;
  const d1 = randInt(rng, 1, 9);
  const d2 = randInt(rng, 1, 9);
  const badCoef = tooBig ? `${d1}${d2}` : `0.${d1}${d2}`;
  const badExp = exp;
  const fixed = toScientific(fromScientific(badCoef, badExp));
  const shown = `${badCoef} × 10${toSup(badExp)}`;

  return {
    type: 'valid_or_fix',
    inputMode: 'true_false_fix',
    difficulty,
    questionText: `Is ${shown} written in valid scientific notation? If not, write the corrected scientific notation.`,
    answer: { kind: 'bool', value: false, fix: fixed },
    hint1: 'In scientific notation, the coefficient a must satisfy 1 ≤ a < 10.',
    hint2: tooBig
      ? `${badCoef} is 10 or more. Move the decimal 1 place left and add 1 to the exponent.`
      : `${badCoef} is less than 1. Move the decimal 1 place right and subtract 1 from the exponent.`,
    explanation: `No — ${badCoef} is not between 1 and 10. Corrected: ${formatSci(fixed)}.`,
    visual: 'notation_card',
    tags: fixed.exponent < 0 ? ['negative_exp'] : [],
    signature: `T7|fix|${badCoef}|${badExp}`,
  };
}

// T8: compare_order (LO9)
function genCompareOrder(rng, difficulty) {
  const count = difficulty === 1 ? 3 : 4;
  const items = [];
  const usedKeys = new Set();

  let tries = 0;
  while (items.length < count && tries < 40) {
    tries++;
    const exp =
      difficulty === 1
        ? randInt(rng, 2, 8)
        : difficulty === 2
        ? randInt(rng, -5, -1)
        : randInt(rng, -6, 7);
    const { value, sci } = makeRandomSci(rng, exp, exp, 0, 2);
    const label = formatSci(sci);
    if (usedKeys.has(label)) continue;
    usedKeys.add(label);
    items.push({ id: `item_${items.length}`, label, value, sci });
  }

  const sorted = [...items].sort((a, b) => compare(a.value, b.value));
  const shuffled = shuffle(rng, items);

  return {
    type: 'compare_order',
    inputMode: 'order',
    difficulty,
    questionText: 'Arrange these numbers from SMALLEST to LARGEST.',
    items: shuffled.map(({ id, label }) => ({ id, label })),
    answer: { kind: 'order', ids: sorted.map((x) => x.id) },
    hint1: 'Compare the exponents of 10 first! A smaller (or more negative) exponent means a smaller number.',
    hint2: 'If two numbers have the same exponent, compare their coefficients.',
    explanation: `From smallest to largest: ${sorted.map((x) => x.label).join(' < ')}.`,
    visual: 'scale_ruler',
    tags: items.some((x) => x.sci.exponent < 0) ? ['negative_exp'] : [],
    signature: `T8|${sorted.map((x) => x.label).join(',')}`,
  };
}

// T9: multiply_divide (LO10)
function genMultiplyDivide(rng, difficulty) {
  const op = difficulty === 1 ? 'mul' : pick(rng, ['mul', 'div']);
  const [lo, hi] = difficulty === 3 ? [-10, 12] : [-5, 8];
  let a, b, result;

  if (op === 'mul') {
    a = { coefficient: String(randInt(rng, 2, 9)), exponent: randInt(rng, lo, hi) };
    b = { coefficient: String(randInt(rng, 2, 9)), exponent: randInt(rng, lo, hi) };
    result = toScientific(
      multiply(fromScientific(a.coefficient, a.exponent), fromScientific(b.coefficient, b.exponent))
    );
  } else {
    const q = { coefficient: String(randInt(rng, 2, 9)), exponent: randInt(rng, lo, hi) };
    b = { coefficient: String(randInt(rng, 2, 9)), exponent: randInt(rng, lo, hi) };
    a = toScientific(
      multiply(fromScientific(q.coefficient, q.exponent), fromScientific(b.coefficient, b.exponent))
    );
    result = q;
  }

  const sym = op === 'mul' ? '×' : '÷';
  const aStr = formatSci(a);
  const bStr = formatSci(b);
  const resStr = formatSci(result);

  return {
    type: 'multiply_divide',
    inputMode: 'notation_pad',
    difficulty,
    questionText: `Calculate (${aStr}) ${sym} (${bStr}). Give your answer in scientific notation.`,
    answer: { kind: 'sci', ...result },
    correctDisplay: resStr,
    hint1: op === 'mul'
      ? 'Multiply the coefficients, and ADD the exponents.'
      : 'Divide the coefficients, and SUBTRACT the exponents.',
    hint2: 'If the resulting coefficient is 10 or more (or less than 1), re-normalise it so 1 ≤ a < 10.',
    explanation: `(${aStr}) ${sym} (${bStr}) = ${resStr}.`,
    visual: 'notation_card',
    tags: [a, b, result].some((x) => x.exponent < 0) ? ['negative_exp'] : [],
    signature: `T9|${op}|${a.coefficient}e${a.exponent}|${b.coefficient}e${b.exponent}`,
  };
}

// T10: word_problem (LO12)
function genWordProblem(rng, difficulty, ctx) {
  const fact = pick(rng, ctx.factsCompare);
  const valA = fromScientific(fact.aCoef, fact.aExp);
  const valB = fromScientific(fact.bCoef, fact.bExp);
  const ratio = toScientific(divide(valA, valB, 2));
  const correctStr = formatSci(ratio);

  const aSci = { coefficient: fact.aCoef, exponent: fact.aExp };
  const bSci = { coefficient: fact.bCoef, exponent: fact.bExp };

  return {
    type: 'word_problem',
    inputMode: 'mcq',
    difficulty,
    questionText: `The ${fact.prop} of ${fact.aName} is ${formatSci(aSci)} ${fact.unit}, and ${fact.bName} is ${formatSci(bSci)} ${fact.unit}. About how many times larger is ${fact.aName}?`,
    answer: { kind: 'sci', ...ratio },
    correctDisplay: correctStr,
    distractors: buildSciDistractors(ratio),
    hint1: 'Divide the larger value by the smaller value: divide coefficients and subtract exponents.',
    hint2: `Exponent difference is ${fact.aExp} − (${fact.bExp}) = ${fact.aExp - fact.bExp}. Now divide ${fact.aCoef} ÷ ${fact.bCoef}.`,
    explanation: `(${formatSci(aSci)}) ÷ (${formatSci(bSci)}) ≈ ${correctStr} times larger.`,
    visual: 'scale_ruler',
    tags: fact.aExp < 0 || fact.bExp < 0 ? ['negative_exp'] : [],
    signature: `T10|${fact.aName}|${fact.bName}`,
  };
}

export const GENERATORS = {
  T1: genIndexForm,
  T2: genEvaluatePower,
  T3: genZeroNegativeExp,
  T4: genToSciLarge,
  T5: genToSciSmall,
  T6: genToOrdinary,
  T7: genValidOrFix,
  T8: genCompareOrder,
  T9: genMultiplyDivide,
  T10: genWordProblem,
};

function expandMix(typeMix, total = 10) {
  if (typeMix.ALL) {
    return ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10'].slice(0, total);
  }
  const list = [];
  for (const [key, count] of Object.entries(typeMix)) {
    for (let i = 0; i < count; i++) list.push(key);
  }
  return list.slice(0, total);
}

export function validateQuestion(q) {
  if (!q || !q.questionText || !q.answer) return false;
  if (q.answer.kind === 'sci' && !isNormalizedCoefficient(q.answer.coefficient)) return false;
  if (q.options && new Set(q.options).size !== q.options.length) return false;
  if (/e-?\d{2,}|\d\.\d{10,}/i.test(q.questionText.replace(/E-?\d+/g, ''))) return false;
  return true;
}

export function collectSignatures(worldQuestions) {
  const set = new Set();
  for (const w of worldQuestions || []) {
    if (!w) continue;
    for (const q of w) {
      if (q?.signature) set.add(q.signature);
    }
  }
  return set;
}

export function generateWorld(world, seed, usedSignatures = new Set()) {
  const rng = mulberry32(seed);
  const plan = shuffle(rng, expandMix(world.typeMix, 10));
  const questions = [];

  for (let i = 0; i < plan.length; i++) {
    const typeKey = plan[i];
    const gen = GENERATORS[typeKey];
    let q = null;
    let tries = 0;
    do {
      const diff = pick(rng, world.difficulty || [1]);
      q = gen(rng, diff, CONTEXT_POOLS);
      tries++;
    } while ((usedSignatures.has(q.signature) || !validateQuestion(q)) && tries < 60);

    usedSignatures.add(q.signature);
    if (q.inputMode === 'mcq') {
      q.options = buildOptions(rng, q);
    }
    q.spokenText = toSpoken(q.questionText);
    q.id = `W${world.id + 1}-Q${String(i + 1).padStart(2, '0')}-${(seed >>> 0).toString(16).slice(-4)}`;
    q.world = world.id;
    questions.push(q);
  }

  return questions;
}

