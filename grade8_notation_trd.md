# Technical Requirements Document (TRD)
## Notation — Exponents, Powers of Ten & Scientific Notation | Grade 8 Math
### Intellia SG | Global Grade 8 Mathematics Curriculum

---

## 1. Technical Overview

This document specifies the architecture, components, state, data models, maths engine, random question generator, simulations, gamification, audio pipeline and quality standards for **"Cosmic Scale Explorers — Notation"** (see `grade8_notation_prd.md`).

- **Structure reference (strict):** https://github.com/p1pachare-cloud/Grade5-Time-Intervals — same folder layout, same component names where the role is the same, same reducer pattern, same `audio.js` / `narration.js` / `audioMap.js` split.
- **UI reference (strict):** https://grade5-time-intervals.vercel.app/ — same dark midnight theme, cards, CTA, bottom bar, intro layout.
- **Hosting:** Vercel build, embedded at `https://intelliasg.com/courses/grade-8-math/lessons/notation/` (iframe or direct route).
- **Audio:** ElevenLabs only, implementing `audio_generation_pipeline.md` (no Web Speech API fallback, matching the reference).

---

## 2. Technology Stack

| Layer | Technology | Version (pin to reference) | Rationale |
|---|---|---|---|
| UI | React (JSX) | `^18.2.0` | Same as reference |
| Build | Vite + `@vitejs/plugin-react` | `^5.1.6` / `^4.2.1` | Same as reference |
| Styling | Tailwind CSS + PostCSS + Autoprefixer | `^3.4.1` | Same `tailwind.config.js` theme extension |
| Icons | lucide-react | `^0.344.0` | Same as reference |
| State | `useReducer` + `useState` | — | Same pattern as reference `App.jsx` |
| Persistence | `localStorage` via `useLocalStorage` hook | — | 24-hour resume |
| Maths | Custom exact-decimal engine on `BigInt` | ES2020 | Removes floating-point display errors |
| Randomness | Seeded PRNG (mulberry32) | — | Random every session, reproducible on resume |
| Diagrams | Inline SVG + CSS | — | Scale ruler, place-value strip |
| Audio | ElevenLabs TTS + HTML5 `Audio` + Web Audio SFX | — | Per pipeline doc |
| Audio proxy | Vercel Serverless Function `api/elevenlabs.js` | Node 18+ | Keeps API key off the client |
| Testing | Vitest + React Testing Library | dev only | Maths + generator tests |

---

## 3. Project Structure (mirrors reference repo)

```
grade8-notation/
├── api/
│   └── elevenlabs.js                    # Serverless TTS proxy (dynamic fallback)
├── public/
│   └── assets/
│       ├── audio/                       # Pre-generated ElevenLabs .mp3 (auto)
│       └── images/story/panel1–6.png    # Story illustrations (same style as reference)
├── scripts/
│   ├── generate_audio.js                # Offline generation → audio/ + audioMap.js
│   └── clean_audio.js                   # Removes orphaned .mp3
├── src/
│   ├── main.jsx
│   ├── App.jsx                          # Root, useReducer, session persistence
│   ├── index.css                        # Copied theme layer from reference + new keyframes
│   ├── components/
│   │   ├── IntroScreen.jsx
│   │   ├── ProgressMap.jsx              # Top 6-phase tracker
│   │   ├── BottomNavBar.jsx             # XP · Streak · Stars · Badges · SCI/E toggle
│   │   ├── phases/
│   │   │   ├── WonderPhase.jsx
│   │   │   ├── StoryPhase.jsx
│   │   │   ├── SimulatePhase.jsx        # Station tabs + Learn→Explore→Check stepper
│   │   │   ├── PlayPhase.jsx            # World map + question loop
│   │   │   └── ReflectPhase.jsx
│   │   ├── simulations/
│   │   │   ├── LearnCard.jsx            # Shared rule + worked example card
│   │   │   ├── QuickCheck.jsx           # 3 random items, pass ≥ 2/3
│   │   │   ├── DecimalHopperStation.jsx # Station A (Concrete)
│   │   │   ├── ScaleZoomStation.jsx     # Station B (Pictorial)
│   │   │   └── NotationForgeStation.jsx # Station C (Abstract)
│   │   ├── quiz/
│   │   │   ├── QuestionRenderer.jsx     # Dispatch by question.inputMode
│   │   │   ├── MCQQuestion.jsx
│   │   │   ├── NumberPadQuestion.jsx
│   │   │   ├── NotationPadQuestion.jsx
│   │   │   ├── TrueFalseFixQuestion.jsx
│   │   │   ├── OrderQuestion.jsx
│   │   │   └── HintOverlay.jsx
│   │   ├── gamification/
│   │   │   ├── WorldMap.jsx
│   │   │   ├── StarRating.jsx
│   │   │   └── BadgePanel.jsx
│   │   └── shared/
│   │       ├── Mascot.jsx               # "Expo" moods
│   │       ├── FeedbackOverlay.jsx
│   │       ├── StoryIllustration.jsx
│   │       ├── FloatingNumbersBackground.jsx  # 10³, ×10, 10⁻⁶, aⁿ, E23
│   │       ├── PlaceValueStrip.jsx
│   │       ├── ScaleRuler.jsx
│   │       ├── NotationCard.jsx         # a × 10ⁿ display (amber coef, cyan exp)
│   │       ├── NotationPad.jsx          # Coefficient + exponent keypad
│   │       └── Sup.jsx                  # Superscript renderer with aria-label
│   ├── data/
│   │   ├── storyContent.js              # Panels, cast, facts table
│   │   ├── worlds.js                    # 10 worlds config
│   │   ├── contextPools.js              # Names, objects, units
│   │   └── badges.js
│   ├── hooks/
│   │   ├── useAudio.js
│   │   └── useLocalStorage.js
│   └── utils/
│       ├── notationMath.js              # Exact decimal + scientific notation engine
│       ├── rng.js                       # mulberry32, randInt, pick, seeded shuffle
│       ├── questionGenerator.js         # 10 type generators + validation + dedupe
│       ├── distractors.js               # Misconception-based wrong options
│       ├── answerCheck.js               # Compare learner input to answer
│       ├── speech.js                    # On-screen notation → spoken text
│       ├── shuffle.js                   # Re-exports seeded shuffle (reference name kept)
│       ├── scoring.js
│       ├── badgeEngine.js
│       ├── audio.js                     # Narration engine (pipeline doc §2D)
│       ├── audioMap.js                  # AUTO-GENERATED
│       └── narration.js                 # Phase scripts (paragraphs/questions only)
├── tests/
│   ├── notationMath.test.js
│   └── questionGenerator.test.js
├── index.html                           # Loads Fredoka + Nunito
├── tailwind.config.js                   # Same extension as reference
├── vite.config.js
└── package.json
```

---

## 4. Application State Architecture

### 4.1 Global State (`App.jsx`)

```javascript
const LOCAL_STORAGE_KEY = 'intellia_notation_session';
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

const initialState = {
  phase: 'intro',                       // intro|wonder|story|simulate|play|reflect
  phaseComplete: { intro: true, wonder: false, story: false, simulate: false, play: false, reflect: false },

  // Simulate
  simStations: [
    { learnSeen: false, exploreDone: false, checkPassed: false },
    { learnSeen: false, exploreDone: false, checkPassed: false },
    { learnSeen: false, exploreDone: false, checkPassed: false },
  ],

  // Randomness
  sessionSeed: null,                    // set once on first load: crypto.getRandomValues
  worldAttempt: Array(10).fill(0),      // increments on retry → new seed per world

  // Practice
  currentWorld: 0,
  worldQuestions: Array(10).fill(null), // generated lazily when a world opens
  worldProgress: Array(10).fill(null),  // { index, correct, answers: [] }
  worldScores: Array(10).fill(null),    // best correct count per world

  // Gamification
  xp: 0, totalStars: 0, streak: 0, maxStreak: 0,
  badges: [], negativeExpCorrect: 0, unlockedBadgeToast: null,

  // Settings
  audioEnabled: true,
  notationFormat: 'sci',                // 'sci' (3.2 × 10⁵) | 'e' (3.2E5)
  captionsEnabled: false,
  savedAt: null,
};
```

### 4.2 Reducer Actions

| Action | Payload | Effect |
|---|---|---|
| `INIT_SESSION` | `{ seed }` | Sets `sessionSeed` if none |
| `SET_PHASE` | `phase` | Navigates; marks phase visited |
| `STATION_LEARN_SEEN` | `stationIdx` | Unlocks Explore |
| `STATION_EXPLORE_DONE` | `stationIdx` | Unlocks Quick Check |
| `STATION_CHECK_PASSED` | `stationIdx` | Completes station; when all 3 → `phaseComplete.simulate = true` |
| `OPEN_WORLD` | `worldIdx` | Generates `worldQuestions[worldIdx]` if null |
| `ANSWER_QUESTION` | `{ question, isCorrect, attempt, hintUsed }` | XP, streak, progress, badges |
| `FINISH_WORLD` | `worldIdx` | Stores best score, stars, unlocks next |
| `RETRY_WORLD` | `worldIdx` | `worldAttempt++`, clears questions → regenerated with a new derived seed |
| `TOGGLE_AUDIO` / `TOGGLE_NOTATION_FORMAT` / `TOGGLE_CAPTIONS` | — | Settings |
| `CLEAR_BADGE_TOAST` | — | — |
| `LOAD_SAVED_STATE` | `state` | Resume (only if `Date.now() - savedAt < SESSION_TTL_MS`) |

### 4.3 Key Logic

```javascript
case 'OPEN_WORLD': {
  const w = action.payload;
  if (state.worldQuestions[w]) return { ...state, currentWorld: w };
  const seed = deriveSeed(state.sessionSeed, w, state.worldAttempt[w]);
  const usedSignatures = collectSignatures(state.worldQuestions);  // no repeats across worlds
  const questions = generateWorld(WORLDS[w], seed, usedSignatures);
  const worldQuestions = [...state.worldQuestions];
  worldQuestions[w] = questions;
  return { ...state, currentWorld: w, worldQuestions };
}

case 'ANSWER_QUESTION': {
  const { question, isCorrect, attempt, hintUsed } = action.payload;
  if (!isCorrect) return { ...state, streak: 0 };
  const xpEarned = calcXP(attempt, hintUsed, state.streak);
  const next = {
    ...state,
    xp: state.xp + xpEarned,
    streak: state.streak + 1,
    maxStreak: Math.max(state.maxStreak, state.streak + 1),
    negativeExpCorrect: state.negativeExpCorrect + (question.tags.includes('negative_exp') ? 1 : 0),
  };
  const newBadges = checkNewBadges(next);
  return newBadges.length
    ? { ...next, badges: [...next.badges, ...newBadges], unlockedBadgeToast: newBadges[0] }
    : next;
}
```

Practice gating: `PlayPhase` is reachable only when `phaseComplete.simulate === true`; the `ProgressMap` dot shows a lock icon otherwise.

---

## 5. Notation Maths Engine (`utils/notationMath.js`)

All values are stored exactly as `sign × digits × 10^exp` (digits = integer string, no leading/trailing zeros). JavaScript floats are **never** used for displayed values.

```javascript
// value = sign * BigInt(digits) * 10^exp
export function parseDecimal(input) {
  const s = String(input).replace(/[,\s\u2009]/g, '');
  const m = s.match(/^(-)?(\d*)(?:\.(\d*))?$/);
  if (!m || (!m[2] && !m[3])) throw new Error(`Invalid number: ${input}`);
  const sign = m[1] ? -1 : 1;
  const frac = m[3] || '';
  let digits = ((m[2] || '') + frac).replace(/^0+/, '');
  let exp = -frac.length;
  if (!digits) return { sign: 1, digits: '0', exp: 0 };
  while (digits.endsWith('0')) { digits = digits.slice(0, -1); exp++; }
  return { sign, digits, exp };
}

const normalize = ({ sign, digits, exp }) => {
  let d = digits.replace(/^0+/, '');
  if (!d) return { sign: 1, digits: '0', exp: 0 };
  while (d.endsWith('0')) { d = d.slice(0, -1); exp++; }
  return { sign, digits: d, exp };
};

/** → { coefficient: "3.2", exponent: 5 } with 1 ≤ |coefficient| < 10 */
export function toScientific(v) {
  const { sign, digits, exp } = normalize(v);
  if (digits === '0') return { coefficient: '0', exponent: 0 };
  const coef = digits[0] + (digits.length > 1 ? '.' + digits.slice(1) : '');
  return { coefficient: (sign < 0 ? '-' : '') + coef, exponent: exp + digits.length - 1 };
}

export function fromScientific(coefficient, exponent) {
  const c = parseDecimal(coefficient);
  return normalize({ ...c, exp: c.exp + exponent });
}

/** Ordinary notation with optional grouping: 150000000000 → "150,000,000,000" */
export function toOrdinary(v, group = ',') {
  const { sign, digits, exp } = normalize(v);
  let out;
  if (exp >= 0) {
    out = (digits + '0'.repeat(exp)).replace(/\B(?=(\d{3})+(?!\d))/g, group);
  } else {
    const pos = digits.length + exp;
    out = pos > 0
      ? digits.slice(0, pos).replace(/\B(?=(\d{3})+(?!\d))/g, group) + '.' + digits.slice(pos)
      : '0.' + '0'.repeat(-pos) + digits;
  }
  return (sign < 0 ? '-' : '') + out;
}

export function multiply(a, b) {
  return normalize({
    sign: a.sign * b.sign,
    digits: (BigInt(a.digits) * BigInt(b.digits)).toString(),
    exp: a.exp + b.exp,
  });
}

/** Divide, rounding to `sig` significant figures (generator prefers exact cases). */
export function divide(a, b, sig = 3) {
  const SCALE = 30n;
  const q = (BigInt(a.digits) * 10n ** SCALE) / BigInt(b.digits);
  return roundSig(normalize({ sign: a.sign * b.sign, digits: q.toString(), exp: a.exp - b.exp - Number(SCALE) }), sig);
}

export function roundSig(v, sig) {
  const n = normalize(v);
  if (n.digits.length <= sig) return n;
  const drop = n.digits.length - sig;
  let kept = BigInt(n.digits.slice(0, sig));
  if (Number(n.digits[sig]) >= 5) kept += 1n;               // half-up
  return normalize({ sign: n.sign, digits: kept.toString(), exp: n.exp + drop });
}

export function compare(a, b) {                              // -1 | 0 | 1 (positives)
  const A = toScientific(a), B = toScientific(b);
  if (A.exponent !== B.exponent) return A.exponent < B.exponent ? -1 : 1;
  const ca = A.coefficient.replace('.', ''), cb = B.coefficient.replace('.', '');
  const len = Math.max(ca.length, cb.length);
  const pa = ca.padEnd(len, '0'), pb = cb.padEnd(len, '0');
  return pa === pb ? 0 : pa < pb ? -1 : 1;
}

export const equals = (a, b) => compare(a, b) === 0;

/** True only when 1 ≤ |coefficient| < 10 (any trailing zeros allowed, e.g. "3.20"). */
export function isNormalizedCoefficient(coefficient) {
  const c = parseDecimal(coefficient.replace('-', ''));
  return c.digits !== '0' && c.exp + c.digits.length - 1 === 0;
}

/** Integer power with BigInt (T2): (-3)^4 → "81" */
export function intPow(base, exponent) {
  if (exponent < 0) throw new Error('Use fraction display for negative exponents');
  return (BigInt(base) ** BigInt(exponent)).toString();
}
```

### 5.1 Formatting (`NotationCard`, `Sup`)

```javascript
const SUP = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻' };
export const toSup = (n) => String(n).split('').map((c) => SUP[c]).join('');

export function formatSci({ coefficient, exponent }, mode = 'sci') {
  return mode === 'e'
    ? `${coefficient}E${exponent}`
    : `${coefficient} × 10${toSup(exponent)}`;
}
```

In React, `NotationCard` renders the exponent with `<sup>` (larger, cyan) rather than Unicode, and sets `aria-label={toSpoken(...)}`.

---

## 6. Random Question Generator (`utils/questionGenerator.js`)

### 6.1 Seeded RNG (`utils/rng.js`)

```javascript
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const randInt = (rng, min, max) => Math.floor(rng() * (max - min + 1)) + min;
export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
export function shuffle(rng, arr) {                 // Fisher–Yates
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const deriveSeed = (sessionSeed, world, attempt) =>
  (sessionSeed ^ Math.imul(world + 1, 0x9E3779B1) ^ Math.imul(attempt + 1, 0x85EBCA6B)) >>> 0;
export const newSessionSeed = () => crypto.getRandomValues(new Uint32Array(1))[0];
```

`sessionSeed` is created once per new session, so **every learner/session gets different questions**, while a refresh within 24 h restores the same in-progress set. `RETRY_WORLD` changes the derived seed so a retried world is entirely new.

### 6.2 Question Schema

```javascript
/**
 * @typedef {Object} Question
 * @property {string}  id          e.g. "W4-Q07-a1f3"
 * @property {string}  type        'index_form' | 'evaluate_power' | 'zero_negative_exp' |
 *                                 'to_sci_large' | 'to_sci_small' | 'to_ordinary' |
 *                                 'valid_or_fix' | 'compare_order' | 'multiply_divide' | 'word_problem'
 * @property {number}  world       0–9
 * @property {1|2|3}   difficulty
 * @property {string}  inputMode   'mcq' | 'number_pad' | 'notation_pad' | 'true_false_fix' | 'order'
 * @property {string}  questionText   On-screen text (Unicode superscripts)
 * @property {string}  spokenText     speech.toSpoken(questionText) — narration source
 * @property {Object}  answer         { kind:'sci', coefficient, exponent } | { kind:'ordinary', value }
 *                                    | { kind:'text', value } | { kind:'order', ids:[] } | { kind:'bool', value, fix? }
 * @property {string[]} [options]     MCQ options (shuffled), exactly one correct
 * @property {Array}    [items]       Order questions: [{ id, label }]
 * @property {string}  hint1, hint2, explanation  (each also has a spoken variant)
 * @property {string}  visual         'place_value' | 'scale_ruler' | 'notation_card' | 'calculator'
 * @property {string[]} tags          e.g. ['negative_exp', 'e_notation']
 * @property {string}  signature      type|canonical values — used for de-duplication
 */
```

### 6.3 Generator Template Example — `to_sci_large` (T4)

```javascript
const DIFF = {
  1: { exp: [3, 6],  coefDp: [0, 1] },
  2: { exp: [6, 12], coefDp: [1, 2] },
  3: { exp: [12, 26], coefDp: [2, 3] },
};

function genToSciLarge(rng, difficulty, ctx) {
  const { exp, coefDp } = DIFF[difficulty];
  const n = randInt(rng, exp[0], exp[1]);
  const dp = randInt(rng, coefDp[0], coefDp[1]);
  const coefDigits = String(randInt(rng, 1, 9)) + Array.from({ length: dp }, () => randInt(rng, 0, 9)).join('');
  const coefficient = dp ? `${coefDigits[0]}.${coefDigits.slice(1)}` : coefDigits;
  const value = fromScientific(coefficient, n);
  const sci = toScientific(value);                       // normalises e.g. "4.50" → "4.5"
  const scene = pick(rng, ctx.largeCountScenes);         // e.g. { who, text: '{name} counts about {v} stars in a photo.' }
  const name = pick(rng, ctx.names);
  const questionText = scene.text.replace('{name}', name).replace('{v}', toOrdinary(value)) +
    ' Write this number in scientific notation.';
  return {
    type: 'to_sci_large', inputMode: 'notation_pad', difficulty, questionText,
    answer: { kind: 'sci', ...sci },
    hint1: `Move the decimal point left until only one non-zero digit is in front of it.`,
    hint2: `Count the hops: ${toOrdinary(value)} needs ${sci.exponent} hops to the left.`,
    explanation: `${toOrdinary(value)} = ${formatSci(sci)} because the decimal point moves ${sci.exponent} places left.`,
    visual: 'place_value', tags: [],
    signature: `to_sci_large|${sci.coefficient}|${sci.exponent}`,
  };
}
```

### 6.4 Generator Template Example — `multiply_divide` (T9)

```javascript
function genMultiplyDivide(rng, difficulty) {
  const op = difficulty === 1 ? 'mul' : pick(rng, ['mul', 'div']);
  const [lo, hi] = difficulty === 3 ? [-12, 15] : [-6, 9];
  let a, b, result;
  if (op === 'mul') {
    a = { coefficient: String(randInt(rng, 2, 9)), exponent: randInt(rng, lo, hi) };
    b = { coefficient: String(randInt(rng, 2, 9)), exponent: randInt(rng, lo, hi) };
    result = toScientific(multiply(fromScientific(a.coefficient, a.exponent), fromScientific(b.coefficient, b.exponent)));
  } else {
    // build the answer first so the division is exact
    const q = { coefficient: String(randInt(rng, 2, 9)), exponent: randInt(rng, lo, hi) };
    b = { coefficient: String(randInt(rng, 2, 9)), exponent: randInt(rng, lo, hi) };
    a = toScientific(multiply(fromScientific(q.coefficient, q.exponent), fromScientific(b.coefficient, b.exponent)));
    result = q;
  }
  const sym = op === 'mul' ? '×' : '÷';
  return {
    type: 'multiply_divide', inputMode: 'notation_pad', difficulty,
    questionText: `Calculate (${formatSci(a)}) ${sym} (${formatSci(b)}). Give your answer in scientific notation.`,
    answer: { kind: 'sci', ...result },
    hint1: op === 'mul' ? 'Multiply the coefficients. Add the exponents.' : 'Divide the coefficients. Subtract the exponents.',
    hint2: 'If the new coefficient is 10 or more (or less than 1), move the decimal point and adjust the exponent.',
    explanation: buildOpExplanation(a, b, op, result),
    visual: 'notation_card',
    tags: [a, b, result].some((x) => x.exponent < 0) ? ['negative_exp'] : [],
    signature: `md|${op}|${a.coefficient}e${a.exponent}|${b.coefficient}e${b.exponent}`,
  };
}
```

### 6.5 All 10 Generators — Parameter Rules

| Type | Random parameters | Constraints |
|---|---|---|
| T1 `index_form` | base 2–12 (or −5…−2 at D3), exponent 3–8, name | Options: `bⁿ` (correct), `nᵇ`, `b × n`, `bⁿ⁻¹` |
| T2 `evaluate_power` | base, exponent; D1 positive, D2 includes `x⁰`, D3 negative bases | Result ≤ 10⁷ (BigInt exact) |
| T3 `zero_negative_exp` | `10⁻ⁿ` n 1–6, `a⁰`, `2⁻ⁿ` as fraction | Options include sign-flip misconception |
| T4 `to_sci_large` | Section 6.3 | — |
| T5 `to_sci_small` | exponent −1…−12 by difficulty, context from small pool (cells, dust, droplets) | Ordinary text ≤ 16 chars after "0." |
| T6 `to_ordinary` | sci value, format random `×10ⁿ` or `E` (tag `e_notation`) | Ordinary string ≤ 20 digits |
| T7 `valid_or_fix` | 50% valid / 50% invalid (`23 × 10⁴`, `0.45 × 10⁻²`, `3.2 × 5⁴`) | Invalid items require the fixed form |
| T8 `compare_order` | 3–4 values; D1 different exponents, D2 same exponent, D3 mixed signs of exponents | All values distinct (`compare ≠ 0`) |
| T9 `multiply_divide` | Section 6.4 | Division built from product → always exact |
| T10 `word_problem` | facts table values + random scenario; "how many times", total/per-unit, E-notation readout | Answers rounded to 2 s.f. with "about" wording |

### 6.6 World Generation, Validation & De-duplication

```javascript
export function generateWorld(world, seed, usedSignatures = new Set()) {
  const rng = mulberry32(seed);
  const plan = shuffle(rng, expandMix(world.typeMix, 10));        // e.g. 5×T4 + 5×T6, random order
  const questions = [];
  for (let i = 0; i < plan.length; i++) {
    let q, tries = 0;
    do {
      q = GENERATORS[plan[i]](rng, pickDifficulty(rng, world.difficulty), CONTEXT_POOLS);
      tries++;
    } while ((usedSignatures.has(q.signature) || !validate(q)) && tries < 50);
    if (tries >= 50) throw new Error(`Generator exhausted for ${plan[i]}`);   // caught by tests, never in prod
    usedSignatures.add(q.signature);
    if (q.inputMode === 'mcq') q.options = buildOptions(rng, q);              // misconception distractors + shuffle
    q.spokenText = toSpoken(q.questionText);
    q.id = `W${world.id + 1}-Q${String(i + 1).padStart(2, '0')}-${(seed >>> 0).toString(16).slice(-4)}`;
    q.world = world.id;
    questions.push(q);
  }
  return questions;
}

function validate(q) {
  if (q.answer.kind === 'sci' && !isNormalizedCoefficient(q.answer.coefficient)) return false;
  if (q.options && new Set(q.options).size !== q.options.length) return false;
  if (/e-?\d{2,}|\d\.\d{10,}/i.test(q.questionText.replace(/E-?\d+/g, ''))) return false;  // float artefacts
  return true;
}
```

### 6.7 Misconception Distractors (`utils/distractors.js`)

| Misconception | Transformation of correct `a × 10ⁿ` |
|---|---|
| Off-by-one hop | `a × 10ⁿ⁺¹`, `a × 10ⁿ⁻¹` |
| Wrong sign of exponent | `a × 10⁻ⁿ` |
| Not normalised | `(a×10) × 10ⁿ⁻¹` shown as e.g. `32 × 10⁴` |
| Counted zeros, not hops | exponent = number of zeros in the ordinary form |
| Added coefficients (T9) | `(a₁ + a₂) × 10ⁿ¹⁺ⁿ²` |
| Multiplied exponents (T9) | `a₁a₂ × 10ⁿ¹·ⁿ²` |

`buildOptions` picks 3 distinct distractors that are not equal to the answer (`compare !== 0`), then shuffles with the world RNG.

### 6.8 Answer Checking (`utils/answerCheck.js`)

| Answer kind | Accepts | Rejects (with tailored feedback) |
|---|---|---|
| `sci` | Value equal AND coefficient normalised; trailing zeros allowed (`3.20 × 10⁵`) | Equal value but not normalised → amber "Almost!" (counts as attempt, hint about 1 ≤ a < 10) |
| `ordinary` | Equal value, commas/spaces ignored | — |
| `order` | Exact id sequence | — |
| `bool` + `fix` | Both parts correct | Partial: correct T/F but wrong fix → hint |

---

## 7. Simulation Station Specs

### 7.1 `DecimalHopperStation.jsx` (Concrete)

| Item | Spec |
|---|---|
| State | `{ step: 'learn'|'explore'|'check', targets: Value[4], idx, pointPos, hops }` |
| Targets | 2 large + 2 small from `rng` (seed = sessionSeed ^ 0xA) |
| Interaction | Drag decimal point (pointer events) or ◀ ▶ buttons / arrow keys; `PlaceValueStrip` re-renders digits with CSS `transform` arc animation (300 ms) |
| Exponent | `hops` = −(pointPos − originalPos); live `NotationCard` |
| Success | Exactly one non-zero digit left of point → gold glow, SFX, Expo `happy` |
| Complete | 4 targets solved → `STATION_EXPLORE_DONE` |

### 7.2 `ScaleZoomStation.jsx` (Pictorial)

| Item | Spec |
|---|---|
| Ruler | SVG, x = `(log10(value) − min) / (max − min) × width`, ticks for every integer exponent −10…21; zoom with `viewBox` (range slider + pinch) |
| Objects | 5 random from facts table; each card shows icon + name; after drop shows `formatSci` |
| Tolerance | Explore ±1 tick; Quick Check exact |
| Log values | `exponent + log10(coefficient)` computed from the exact form (display stays exact) |
| Complete | All 5 placed → `STATION_EXPLORE_DONE` |

### 7.3 `NotationForgeStation.jsx` (Abstract)

| Item | Spec |
|---|---|
| Targets | 4 random: 2 normalise (ordinary → sci), 1 multiply, 1 divide (reuse T4/T9 generators at difficulty 1) |
| Input | `NotationPad`: coefficient keys 0–9 and ".", exponent dial −12…26 with ± buttons |
| States | `idle` → `amber` (value right, not normalised) → `gold` (correct) / `shake` (wrong) |
| Learn Card | Laws table rows animate in sequence; each row narrated with `emphasize()` |

### 7.4 Shared `LearnCard.jsx` / `QuickCheck.jsx`

- `LearnCard` props: `{ rule, example, narration, onDone }`; "Got it" enabled on narration end or after 8 s (or immediately when audio is off).
- `QuickCheck` props: `{ generator, count = 3, passMark = 2, onPass }`; regenerates fresh items on failure.

---

## 8. Audio Pipeline (matching `audio_generation_pipeline.md`)

### 8.1 Voice Configuration

```javascript
export const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';   // Alice
export const MODEL_ID = 'eleven_multilingual_v2';
```

### 8.2 Style Settings (identical to pipeline doc)

```javascript
export const VOICE_SETTINGS = {
  celebration:   { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question:      { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis:      { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:      { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement:     { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction:   { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};
```

### 8.3 What Is Pre-generated vs Dynamic

| Content | Count (approx.) | Mode |
|---|---|---|
| Wonder (hook + question + welcome) | 3 | Pre-generated |
| Story panels | 6 | Pre-generated |
| Learn Cards (rules + worked examples) | ~12 | Pre-generated |
| Station instructions | 3 | Pre-generated |
| Feedback pools (celebration 8, encouragement 8) | 16 | Pre-generated, random pick |
| Generic hints ("Count the hops…", "Add the exponents…") | ~20 | Pre-generated |
| World intros (paragraph only, not the world title) | 10 | Pre-generated |
| Reflect prompts + completion | 4 | Pre-generated |
| **Random practice questions, specific hints, explanations** | unbounded | **Dynamic fallback** (§8.6) |

### 8.4 Offline Generation (`scripts/generate_audio.js`)

Same behaviour as the reference script: reads `phrases`, applies per-style settings, calls ElevenLabs, saves `public/assets/audio/<key>.mp3`, writes `src/utils/audioMap.js`, waits 500 ms between calls, and **skips files that already exist**.

```javascript
const API_KEY = process.env.VITE_ELEVENLABS_API_KEY || process.env.ELEVENLABS_API_KEY || '';
const phrases = [
  { key: 'audio_wonder_hook_0', style: 'statement',
    text: "Mike typed the distance from Earth to the Sun into the exhibit screen: 150 billion metres. Yuki typed the width of a virus: 0.0000001 metres. The labels don't fit, and nobody can count the zeros." },
  { key: 'audio_wonder_question_0', style: 'question',
    text: 'How can scientists write both numbers quickly and clearly?' },
  { key: 'audio_story_panel3_0', style: 'statement',
    text: '150 billion is 1.5 multiplied by ten, eleven times. So we write it as 1.5 times 10 to the power of 11. The 11 is the exponent. It tells us how many times we multiply by 10.' },
  { key: 'audio_learn_a_rule_0', style: 'emphasis',
    text: 'Every time the decimal point hops one place, the number changes by a factor of 10.' },
  { key: 'audio_correct_0', style: 'celebration', text: "Stellar! That's exactly right!" },
  // ... all fixed phrases
];
// POST https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}
// body: { text, model_id: MODEL_ID, voice_settings: VOICE_SETTINGS[style] }
// audioMap.js: export const audioMap = { "<text>": "/assets/audio/<key>.mp3", ... }
```

> Keys in `audioMap` are the **spoken** strings (after `toSpoken`), because that is what `narrate()` receives.

### 8.5 Spoken Text Conversion (`utils/speech.js`)

```javascript
const FROM_SUP = { '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-' };
const supToNum = (s) => Number(s.split('').map((c) => FROM_SUP[c]).join(''));
const powWord = (n) => (n < 0 ? `negative ${-n}` : `${n}`);

export function toSpoken(text) {
  return text
    .replace(/(\d+(?:\.\d+)?)E(-?\d+)/g, (_, c, e) => `${c} E ${e}, which means ${c} times 10 to the power of ${powWord(+e)}`)
    .replace(/×\s*10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, s) => `times 10 to the power of ${powWord(supToNum(s))}`)
    .replace(/(\(?-?\d+\)?)([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, b, s) => `${b} to the power of ${powWord(supToNum(s))}`)
    .replace(/\b\d{1,3}(,\d{3}){3,}\b/g, (m) => largeToWords(m))   // 150,000,000,000 → "150 billion"
    .replace(/×/g, 'times').replace(/÷/g, 'divided by');
}
```

Unit-tested so every on-screen string has a deterministic spoken form (parity rule).

### 8.6 Frontend Engine (`utils/audio.js`) — pipeline §2D

```javascript
import { audioMap } from './audioMap.js';
import { VOICE_SETTINGS } from './voiceConfig.js';

export const say = (text) => ({ text, style: 'statement' });
export const ask = (text) => ({ text, style: 'question' });
export const cheer = (text) => ({ text, style: 'celebration' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct = (text) => ({ text, style: 'instruction' });
export const encourage = (text) => ({ text, style: 'encouragement' });

const dynamicCache = new Map();              // text|style → objectURL (session only)
let currentAudio = null;
let currentQueue = null;

export async function getAudioUrl(text, style) {
  const key = text.trim();
  if (audioMap[key]) return audioMap[key];                       // 1. static asset
  const cacheKey = `${key}|${style}`;
  if (dynamicCache.has(cacheKey)) return dynamicCache.get(cacheKey);
  const res = await fetch('/api/elevenlabs', {                    // 2. dynamic via proxy
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: key, style }),
  });
  if (!res.ok) return null;                                       // silent skip, never blocks UI
  const url = URL.createObjectURL(await res.blob());
  dynamicCache.set(cacheKey, url);
  return url;
}

export async function narrate(segments, interrupt = true) {
  if (interrupt) stopNarration();
  const symbol = Symbol('queue');
  currentQueue = symbol;
  let nextUrl = getAudioUrl(segments[0].text, segments[0].style);
  for (let i = 0; i < segments.length; i++) {
    const url = await nextUrl;
    if (i + 1 < segments.length) nextUrl = getAudioUrl(segments[i + 1].text, segments[i + 1].style); // preload
    if (currentQueue !== symbol) return;
    if (!url) continue;
    await new Promise((resolve) => {
      currentAudio = new Audio(url);
      currentAudio.onended = resolve;
      currentAudio.onerror = resolve;
      currentAudio.play().catch(resolve);                         // autoplay block → skip
    });
  }
}

export function stopNarration() {
  currentQueue = null;
  if (currentAudio) { currentAudio.pause(); currentAudio.currentTime = 0; currentAudio = null; }
}
```

- `PlayPhase` **prefetches** the next question's `spokenText` while the learner answers the current one, so dynamic audio is usually ready before it is needed.
- `useAudio(segments, enabled, deps)` hook = same signature as the reference; calls `narrate` on mount/deps change and `stopNarration` on cleanup.

### 8.7 Serverless Proxy (`api/elevenlabs.js`)

```javascript
import { VOICE_SETTINGS, VOICE_ID, MODEL_ID } from '../src/utils/voiceConfig.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { text, style = 'statement' } = req.body || {};
  if (typeof text !== 'string' || !text.trim() || text.length > 600) return res.status(400).end();
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
    body: JSON.stringify({ text, model_id: MODEL_ID, voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.statement }),
  });
  if (!r.ok) return res.status(502).end();
  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');  // CDN caches repeat phrases
  res.send(Buffer.from(await r.arrayBuffer()));
}
```

**Security:** the production key lives only in the Vercel env var `ELEVENLABS_API_KEY`. `VITE_`-prefixed variables are bundled into client JS, so `VITE_ELEVENLABS_API_KEY` is used **only** by the Node generation script and must never be read in `src/`. Add basic per-IP rate limiting (e.g. 60 requests/min) on the proxy.

### 8.8 Cleanup & Parity

- `scripts/clean_audio.js`: unchanged from the pipeline — deletes `.mp3` files not referenced in `audioMap`.
- CI check `npm run audio:verify`: every string returned by `narration.js` (fixed scripts) exists in `audioMap`; every narrated paragraph's source text exists in `storyContent.js`/component text; no title strings appear in `phrases`.

### 8.9 Narration Scripts (`utils/narration.js`) — paragraphs & questions only

```javascript
export const getWonderNarration = () => [
  say(toSpoken(STORY.wonder.hook)),
  ask(STORY.wonder.question),
];
export const getStoryPanelNarration = (i) => [say(toSpoken(STORY.panels[i].text))];
export const getLearnCardNarration = (station) => LEARN[station].map((line) => emphasize(toSpoken(line)));
export const getStationInstructionNarration = (station) => [instruct(STATIONS[station].instruction)]; // no "Station A:" title
export const getQuestionNarration = (q) => [ask(q.spokenText)];
export const getFeedbackNarration = (correct, attempt, rng) =>
  correct ? [cheer(pick(rng, CELEBRATIONS))] : [encourage(ENCOURAGEMENTS[Math.min(attempt, 2)])];
```

---

## 9. Gamification Implementation

### 9.1 XP (`utils/scoring.js`)

```javascript
export function calcXP(attempt, hintUsed, streakBefore) {
  const base = hintUsed ? 5 : attempt === 1 ? 10 : attempt === 2 ? 7 : 0;
  const bonus = streakBefore + 1 >= 5 && base > 0 ? 5 : 0;
  return base + bonus;
}
export const starsFor = (correct) => (correct >= 10 ? 3 : correct >= 8 ? 2 : correct >= 6 ? 1 : 0);
export const calcTotalStars = (scores) => scores.reduce((s, c) => s + (c == null ? 0 : starsFor(c)), 0);
export const isWorldUnlocked = (scores, w) => w === 0 || (scores[w - 1] ?? 0) >= 6;
```

Third-attempt reveals earn 0 XP and reset the streak; no XP is ever subtracted.

### 9.2 Badge Engine (`utils/badgeEngine.js`)

```javascript
export const BADGES = [
  { id: 'curious_explorer', test: (s) => s.phaseComplete.wonder && s.phaseComplete.story },
  { id: 'decimal_hopper',   test: (s) => s.simStations[0].checkPassed },
  { id: 'notation_forger',  test: (s) => s.simStations.every((x) => x.checkPassed) },
  { id: 'notation_champion',test: (s) => { const p = s.worldScores.filter((x) => x != null);
                                           return p.length >= 5 && p.reduce((a, b) => a + b, 0) / (p.length * 10) >= 0.8; } },
  { id: 'perfect_orbit',    test: (s) => s.worldScores.some((x) => x === 10) },
  { id: 'streak_star',      test: (s) => s.maxStreak >= 10 },
  { id: 'tiny_titan',       test: (s) => s.negativeExpCorrect >= 5 },
  { id: 'cosmic_master',    test: (s) => Object.values(s.phaseComplete).every(Boolean) },
];
export const checkNewBadges = (s) => BADGES.filter((b) => !s.badges.includes(b.id) && b.test(s)).map((b) => b.id);
```

### 9.3 Worlds Config (`data/worlds.js`)

```javascript
export const WORLDS = [
  { id: 0, name: 'CERN Particle Portal',      flag: '🇨🇭', themeColor: '#3b82f6', typeMix: { T1: 5, T2: 5 },            difficulty: [1] },
  { id: 1, name: 'Tokyo Micro Lab',           flag: '🇯🇵', themeColor: '#a855f7', typeMix: { T3: 6, T2: 4 },            difficulty: [1] },
  { id: 2, name: 'Amazon Canopy Count',       flag: '🇧🇷', themeColor: '#10b981', typeMix: { T4: 6, T6: 4 },            difficulty: [1, 2] },
  { id: 3, name: 'Great Barrier Reef Lagoon', flag: '🇦🇺', themeColor: '#06b6d4', typeMix: { T5: 6, T6: 4 },            difficulty: [2] },
  { id: 4, name: 'Sahara Sand Sea',           flag: '🇲🇦', themeColor: '#eab308', typeMix: { T4: 3, T5: 3, T6: 4 },      difficulty: [2] },
  { id: 5, name: 'Mumbai Data Hub',           flag: '🇮🇳', themeColor: '#6366f1', typeMix: { T7: 6, T6: 4 },            difficulty: [2] },
  { id: 6, name: 'Everest Base Camp',         flag: '🇳🇵', themeColor: '#38bdf8', typeMix: { T8: 10 },                  difficulty: [2, 3] },
  { id: 7, name: 'Houston Mission Control',   flag: '🇺🇸', themeColor: '#f59e0b', typeMix: { T9: 10 },                  difficulty: [2, 3] },
  { id: 8, name: 'Atacama Star Observatory',  flag: '🇨🇱', themeColor: '#ec4899', typeMix: { T10: 6, T9: 4 },           difficulty: [3] },
  { id: 9, name: 'Galactic Gateway',          flag: '🌍', themeColor: '#14b8a6', typeMix: { ALL: 10 },                  difficulty: [3] },
];
```

---

## 10. Styling — Theme Layer (copied from reference, extended)

`tailwind.config.js` keeps the reference `fontFamily` (nunito, fredoka), `brand` teal palette and `bounce-short` / `pulse-glow` / `float` animations. `index.css` copies the reference base layer (`#0c0e28` body + radial gradients, scrollbar, `.glass-panel`, `.glass-card`, `.glow-gold`, `.glow-cyan`, `.glow-teal`, `.btn-journey`) and adds:

```css
/* Decimal point hop */
@keyframes hop { 0% { transform: translate(0,0) } 50% { transform: translate(var(--dx), -18px) } 100% { transform: translate(var(--dx), 0) } }
.decimal-hop { animation: hop 300ms ease-out forwards; }

/* Unneeded zeros fade */
@keyframes poof { to { opacity: 0; transform: scale(.4) translateY(-10px); filter: blur(2px); } }
.zero-poof { animation: poof 400ms ease-in forwards; }

/* Forge states */
.forge-amber { box-shadow: 0 0 25px rgba(251,191,36,.35); border-color: rgba(251,191,36,.7); }
.forge-gold  { box-shadow: 0 0 35px rgba(251,191,36,.6);  border-color: #fbbf24; }

/* Wrong answer */
@keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-8px)} 40%,80%{transform:translateX(8px)} }
.shake { animation: shake 400ms ease-in-out; }

/* XP float */
@keyframes xpFloat { to { opacity: 0; transform: translateY(-40px); } }
.xp-float { animation: xpFloat 900ms ease-out forwards; }

/* Notation colour coding (whole lesson) */
.coef { color: #fbbf24; }  /* amber-400 */
.expo { color: #22d3ee; }  /* cyan-400  */

@media (prefers-reduced-motion: reduce) {
  .decimal-hop, .zero-poof, .shake, .xp-float, .animate-float, .animate-pulse-glow { animation: none !important; }
}
```

Component class patterns must reuse the reference's exact utility strings, e.g. cards `bg-[#191c4d] border-2 border-[#2e337d] rounded-3xl … shadow-2xl hover:scale-105 hover:border-amber-400/60`, pills `bg-[#191c4d] border border-[#2e337d] rounded-full`, bottom bar `fixed bottom-0 … bg-[#0c0e28]/95 backdrop-blur-md border-t border-[#1e2259]`.

---

## 11. Component Prop Contracts

| Component | Props |
|---|---|
| `IntroScreen` | `onStart()` |
| `ProgressMap` | `phase, phaseComplete, onNavigate(phase), audioEnabled, onToggleAudio()` |
| `BottomNavBar` | `xp, streak, totalStars, unlockedBadges, notationFormat, onToggleNotationFormat(), onOpenBadges()` |
| `WonderPhase` / `StoryPhase` | `onNext(), audioEnabled` |
| `SimulatePhase` | `stations, dispatch, audioEnabled, notationFormat, seed` |
| `PlayPhase` | `state, dispatch, audioEnabled, notationFormat` |
| `QuestionRenderer` | `question, notationFormat, onAnswer({ isCorrect, attempt, hintUsed })` |
| `NotationPad` | `value: {coefficient, exponent}, onChange, onSubmit, expRange=[-12,26]` |
| `NotationCard` | `coefficient, exponent, format='sci', size='lg'` |
| `PlaceValueStrip` | `value, pointPos, onMovePoint(delta), interactive` |
| `ScaleRuler` | `objects, placements, onPlace(id, exp), zoom, tolerance` |
| `Mascot` | `mood, message?` |
| `FeedbackOverlay` | `type: 'correct'|'almost'|'wrong'|'reveal', xp?, explanation?` |
| `ReflectPhase` | `state, onExport()` |

---

## 12. Performance Requirements

| Metric | Target |
|---|---|
| JS bundle (gzip) | ≤ 200 KB |
| First Contentful Paint (4G, mid-range phone) | ≤ 1.8 s |
| Time to Interactive | ≤ 3.0 s |
| World generation (10 questions) | ≤ 20 ms |
| Static audio start | ≤ 150 ms (preloaded) |
| Dynamic audio start | ≤ 2 s (usually 0 due to prefetch) |
| Animations | 60 fps; only `transform`/`opacity` animated |
| Audio assets | mp3 44.1 kHz 128 kbps; lazy-loaded per phase |
| Images | Story panels WebP ≤ 150 KB each, `loading="lazy"` from panel 2 |

---

## 13. Browser & Device Support

| Platform | Support |
|---|---|
| Chrome / Edge (last 2) | Full |
| Safari 15+ / iPadOS 15+ | Full (audio starts after first tap — Start Journey button unlocks audio context) |
| Firefox (last 2) | Full |
| Android Chrome 100+ | Full |
| Chromebooks (school) | Full; tested at 1366 × 768 |
| Min width | 375 px |

`BigInt` is required (all targets above support it).

---

## 14. Embedding in Intellia

- Served as an iframe at the lesson URL with `allow="autoplay"`.
- On lesson completion the app posts a message for the host page (optional, ignored if not used):

```javascript
window.parent?.postMessage(
  { type: 'INTELLIA_LESSON_COMPLETE', lesson: 'grade-8-notation', xp, stars: totalStars, badges },
  'https://intelliasg.com'
);
```

---

## 15. Quality & Testing Standards

| Area | Test |
|---|---|
| Maths engine | Vitest: parse/format round-trips for 10,000 random values; `toScientific(parseDecimal('0.00036'))` → `3.6`, `-4`; `multiply` of `6×10⁵`, `4×10⁷` → `2.4×10¹³`; `compare` ordering; `isNormalizedCoefficient('10')` → false |
| Generator | 1,000 seeds × 10 worlds: every question passes `validate`, exactly one correct MCQ option, no duplicate signatures within a session, no float artefacts in any text |
| Randomness | Two different seeds produce < 5% overlapping signatures; same seed reproduces identical set (resume) |
| Speech | Snapshot tests for `toSpoken` on every question type and every fixed script |
| Audio parity | `npm run audio:verify` passes in CI; no titles in `phrases` |
| UI parity | Visual review against `grade5-time-intervals.vercel.app` (intro, cards, bottom bar, overlays) at 1440, 1024, 768, 375 px |
| Accessibility | axe-core: 0 critical issues; full keyboard run-through of all 6 phases |
| Persistence | Refresh mid-world resumes same question; > 24 h starts a new session with a new seed |
| Gating | Practice cannot be opened before all 3 stations pass (direct nav attempt blocked) |

**Scripts (`package.json`)**

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "audio:generate": "node scripts/generate_audio.js",
    "audio:clean": "node scripts/clean_audio.js",
    "audio:verify": "node scripts/verify_audio.js"
  }
}
```
