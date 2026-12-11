# Product Requirements Document (PRD)
## Notation — Exponents, Powers of Ten & Scientific Notation | Grade 8 Math
### Intellia SG | Global Grade 8 Mathematics Curriculum

---

## 1. Executive Summary

This document defines the product requirements for **"Cosmic Scale Explorers — Notation"**, an interactive, gamified, simulation-based lesson module for **Grade 8 students (age 13–14)**, teaching **mathematical notation for very large and very small numbers**: index (exponent) notation, integer exponents including zero and negatives, powers of ten, and **scientific notation / standard form** (`a × 10ⁿ`, where `1 ≤ a < 10`).

The module is a standalone **React 18 (Vite + JSX + Tailwind)** web application that **strictly mirrors the visual language, UX structure, file structure and interaction patterns** of the reference product:

- Reference site: **https://grade5-time-intervals.vercel.app/**
- Reference repository: **https://github.com/p1pachare-cloud/Grade5-Time-Intervals**

It will be hosted inside the Intellia course catalogue, following the same URL family as `https://intelliasg.com/courses/grade-3-math`:

```
https://intelliasg.com/courses/grade-8-math/lessons/notation/
```

Audio narration follows the **ElevenLabs pipeline** in `audio_generation_pipeline.md` exactly: Voice **Alice** (`Xb7hH8MSUJpSbSDYk0k2`), model `eleven_multilingual_v2`, hybrid **pre-generation + dynamic fallback**, the same per-style voice settings, and the strict rule that **only paragraph text and questions are narrated — never titles or headings**.

The lesson follows a global narrative: the **Global Science Squad** — John, Mike, Sarah, Emma, Liam, Sofia, Noah, Aisha, Carlos, Yuki, Priya and Lucas — build a "From Atoms to Galaxies" exhibit for the International Young Scientists Fair and discover that numbers with too many zeros are impossible to read, compare or print… until they learn notation.

The module follows Intellia's **6-phase learner journey** — **learning first, practice second**:

```
INTRO → WONDER → STORY → SIMULATE (Learn + Explore) → PRACTICE (Random Questions) → REFLECT
```

---

## 2. Product Vision & Goals

**Vision**
Make the scale of the universe — from a hydrogen atom (≈ 1 × 10⁻¹⁰ m) to the Milky Way (≈ 9.5 × 10²⁰ m) — feel touchable, so 13–14 year olds understand *why* notation exists before practising *how* to use it, through simulations, story and fully randomized gamified practice.

**Goals**

| Goal | Metric |
|---|---|
| Learning Completion | ≥ 85% of students complete all 6 phases |
| Learn-Before-Practice | 100% of students pass through all 3 Learn Cards before Practice unlocks |
| Practice Engagement | ≥ 90% attempt at least 10 practice questions |
| Score Achievement | Average first-attempt Practice score ≥ 75% |
| Session Duration | Average engagement ≥ 20 minutes per session |
| Curriculum Alignment | 100% of questions mapped to a learning objective (Section 4) |
| Simulation Interaction Rate | ≥ 95% complete all 3 simulation stations |
| Randomization Integrity | 0 identical question sets across two sessions; 0 repeated questions within one session |

---

## 3. Target Users

**Primary: Grade 8 Students (Age 13–14), worldwide**
- Fluent with place value, decimals, and multiplication by 10/100/1000
- Ready for symbolic reasoning, but still benefit from visual scaffolds (CPA)
- Motivated by streaks, levels, badges, leaderboard-style XP, and a story with stakes
- Global classrooms (IB, Cambridge, Common Core, CBSE, Singapore, UK, Australia) — content must avoid region-specific units or spellings where possible (metric/SI units used throughout)

**Secondary: Teachers & Parents**
- Assign as classwork, homework, flipped-classroom pre-learning, or revision
- Expect standards alignment and visible progress (phase tracker, stars, badges)
- May review the Reflect summary (exportable)

---

## 4. Curriculum Alignment — Global Grade 8 Mathematics

**Topic:** Notation — Exponents & Scientific Notation
**Programme:** Intellia Grade 8 Math — Number & Algebra: Powers and Notation
**Lesson URL:** `https://intelliasg.com/courses/grade-8-math/lessons/notation/`

**Source frameworks (only topic-relevant content was taken from each):**

| Framework | Relevant content used |
|---|---|
| U.S. Common Core — Grade 8 Expressions & Equations (8.EE.A.1, 8.EE.A.3, 8.EE.A.4) | Integer exponent properties; estimating quantities as a single digit × a power of 10; operations with scientific notation, choosing units, interpreting calculator notation |
| Cambridge Lower Secondary Mathematics (Stages 8–9) | Index notation, positive/zero/negative integer powers of 10, standard form |
| UK National Curriculum — Key Stage 3 | Use integer powers; interpret and compare numbers in standard form `A × 10ⁿ`, `1 ≤ A < 10` |
| Singapore MOE Secondary 1–2 (G3/Express) | Standard form, laws of indices with integer indices |
| CBSE / NCERT Class 8 — Exponents and Powers | Negative exponents, laws of exponents, expressing very small and large numbers in standard form, comparing them |
| IB MYP Mathematics (Years 2–3) | Number: exponents, scientific notation in real-world contexts |
| Australian Curriculum v9 (Years 8–9) | Index notation with integer indices; scientific notation (extension) |

**Learning Objectives**

| LO | Description |
|---|---|
| LO1 | Read and write repeated multiplication in index notation (`aⁿ`: base, exponent, power) |
| LO2 | Evaluate powers with positive integer exponents, including negative bases |
| LO3 | Understand and apply zero exponents (`a⁰ = 1`, `a ≠ 0`) and negative exponents (`a⁻ⁿ = 1/aⁿ`) |
| LO4 | Relate powers of 10 to place value (`10³ = 1000`, `10⁻³ = 0.001`) |
| LO5 | Convert large numbers from standard (ordinary) notation to scientific notation |
| LO6 | Convert small numbers (0 < x < 1) to scientific notation |
| LO7 | Convert scientific notation back to ordinary notation |
| LO8 | Recognise valid scientific notation (`1 ≤ a < 10`) and correct invalid forms (e.g. `32 × 10⁴ → 3.2 × 10⁵`) |
| LO9 | Compare and order numbers written in scientific notation |
| LO10 | Multiply and divide numbers in scientific notation using laws of exponents |
| LO11 | Interpret calculator/computer E-notation (`6.02E23`) |
| LO12 | Solve real-world problems with scientific notation, including "how many times larger" estimation |

**Concrete → Pictorial → Abstract (CPA) Progression**
- **Concrete:** Drag the decimal point and *watch* digits shift on a place-value strip; each hop is ×10 or ÷10 and the exponent counter ticks.
- **Pictorial:** A zoomable powers-of-ten scale ruler (10⁻¹⁰ m → 10²¹ m) where real objects are placed by magnitude.
- **Abstract:** Build `a × 10ⁿ` from coefficient tiles and an exponent dial; apply laws of exponents symbolically.

**Number Ranges by Difficulty**

| Level | Exponent range | Coefficient | Examples |
|---|---|---|---|
| Easy | 10⁰ – 10⁶, 10⁻¹ – 10⁻³ | 1 decimal place | `4.5 × 10³`, `2 × 10⁻²` |
| Medium | 10⁻⁸ – 10¹² | up to 2 d.p. | `7.35 × 10²²`… capped; `3.08 × 10⁻⁶` |
| Hard | 10⁻¹² – 10²⁶ | up to 3 d.p., operations needing re-normalisation | `(6 × 10⁵)(4 × 10⁷) = 2.4 × 10¹³` |

**Vocabulary Focus**
"base", "exponent", "index / indices", "power", "power of ten", "scientific notation", "standard form", "ordinary notation", "coefficient", "order of magnitude", "E-notation".

> Note: "Standard form" means scientific notation in UK/Singapore/Cambridge/CBSE usage, but "ordinary written form" in U.S. usage. The UI always shows **"scientific notation (standard form)"** together and uses **"ordinary notation"** for the long form, so learners from every system recognise the terms.

---

## 5. The 6-Phase Learner Journey (Intellia Model)

```mermaid
flowchart LR
  I[INTRO] --> W[1 · WONDER]
  W --> S[2 · STORY]
  S --> SIM[3 · SIMULATE<br/>Learn Card → Explore → Quick Check]
  SIM --> P[4 · PRACTICE<br/>10 worlds × 10 random Qs]
  P --> R[5 · REFLECT]
```

```
┌────────────────────────────────────────────────────────────────────────────┐
│ INTRO SCREEN                                                               │
│ Pill badge: "Grade 8 Math · Notation"                                      │
│ Giant title: "COSMIC SCALE" (amber)  /  "EXPLORERS" (orange)               │
│ Mascot speech card: "Hey Explorer! Ready to shrink to an atom and zoom     │
│ out to a galaxy? 🚀"                                                        │
│ 5 phase cards (Wonder · Story · Simulate · Practice · Reflect)             │
│ Gold "Start Journey" button · info pills (≈ 25 min · 100 Qs · 8 badges)    │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 1 — WONDER (≈ 1–2 min)                                               │
│ Hook (narrated): "Mike typed the distance from Earth to the Sun into the   │
│ exhibit screen: 150,000,000,000 metres. Yuki typed the width of a virus:   │
│ 0.0000001 metres. The labels don't fit, and nobody can count the zeros.    │
│ How can scientists write both numbers quickly and clearly?"                │
│ Visual: Earth–Sun animation with a label overflowing; zoom-in to a virus   │
│ with a label overflowing the other way. Zeros physically spill out.        │
│ Mascot "Expo" appears puzzled → "Let's discover the power of NOTATION!"    │
│ Tap-to-guess: "How many zeros?" (no score, curiosity only)                 │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 2 — STORY (≈ 3 min) — "The Atoms-to-Galaxies Exhibit" (6 panels)     │
│ (see Section 6)                                                            │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 3 — SIMULATE (≈ 7–9 min) — LEARN FIRST                               │
│ 3 stations, each = Learn Card → Interactive Simulation → 3 Quick Checks    │
│ A "Decimal Hopper" (Concrete)  B "Scale Zoom Ruler" (Pictorial)            │
│ C "Notation Forge" (Abstract)                                              │
│ All 3 must be completed to unlock Practice.                                │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 4 — PRACTICE (≈ 8–10 min) — IntelliPlay™                             │
│ 10 worlds × 10 questions = 100, ALL generated randomly every session       │
│ World unlocks at ≥ 6/10 · Stars 1–3 · XP · Streak 🔥 · Badges              │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 5 — REFLECT (≈ 2 min)                                                │
│ Journal: "Pick the tiniest and the biggest thing you can think of. Write   │
│ each one in scientific notation and tell Expo why notation helps."         │
│ Summary card: XP, stars, badges, best streak, strongest/weakest LO.        │
│ "Cosmic Scale Master" badge unlocks. Export summary (PNG) for teacher.     │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Phase 2 — Story Design: "The Atoms-to-Galaxies Exhibit"

**Cast — The Global Science Squad** (video-call club preparing for the International Young Scientists Fair)

| Character | City | Role in story |
|---|---|---|
| John | London 🇬🇧 | Team captain, keeps the exhibit plan |
| Mike | New York 🇺🇸 | Space data — distances to planets and stars |
| Sarah | Sydney 🇦🇺 | Ocean life — plankton and coral |
| Emma | Toronto 🇨🇦 | Designs the exhibit labels |
| Liam | Dublin 🇮🇪 | The joker who keeps miscounting zeros |
| Sofia | Madrid 🇪🇸 | Human body — cells and blood |
| Noah | Cape Town 🇿🇦 | Wildlife populations |
| Aisha | Dubai 🇦🇪 | Engineering — tallest buildings, materials |
| Carlos | Mexico City 🇲🇽 | Calculator wizard who discovers E-notation |
| Yuki | Tokyo 🇯🇵 | Microscopes — viruses and atoms |
| Priya | Bengaluru 🇮🇳 | World populations and data |
| Lucas | São Paulo 🇧🇷 | Rainforest — counting trees and insects |

**Mascot:** **Expo** — a small rocket-robot with a glowing "×10" antenna that can zoom (shrink/grow) through scales.

**Panels** (each panel: illustration, on-screen paragraph, narration of the paragraph only, highlighted vocabulary)

| # | Panel text (on-screen = narrated) | Visual | Concept |
|---|---|---|---|
| 1 | "Twelve friends from twelve cities form the Global Science Squad. Their exhibit, From Atoms to Galaxies, must show the size of everything from a hydrogen atom to the Milky Way — on one wall." | World map with 12 pins, video-call grid | Motivation |
| 2 | "Liam writes the Earth-to-Sun distance as 15,000,000,000 metres. Mike frowns: 'You dropped a zero! It's 150,000,000,000.' Counting zeros is slow and easy to get wrong." | Two labels side by side, zeros highlighted red/green | Why notation |
| 3 | "Expo zooms in: 150,000,000,000 is 1.5 multiplied by ten, eleven times. So we write it as 1.5 × 10¹¹. The 11 is the exponent — it tells us how many times we multiply by 10." | Decimal point hopping 11 places, counter 1→11 | Index & scientific notation (large) |
| 4 | "Yuki's virus is 0.0000001 metres wide. This time the decimal point hops 7 places to the right, so the exponent is negative: 1 × 10⁻⁷ metres. Negative exponents mean tiny numbers!" | Microscope zoom, point hopping right | Negative exponents (small) |
| 5 | "Carlos multiplies on his calculator and sees 5.97E24. 'That's 5.97 × 10²⁴ kilograms — the mass of Earth!' Sofia adds that the Moon's mass is 7.35 × 10²² kg. Earth is about 81 times heavier." | Calculator screen → notation card; balance scale | E-notation, comparing, dividing |
| 6 | "The exhibit wall finally fits: every label is short, clear, and easy to compare. From 10⁻¹⁰ to 10²¹ — notation lets the whole universe fit on one wall!" | Final wall poster, objects on log ruler | Summary |

Facts used (rounded, verified): Earth–Sun ≈ 1.5 × 10¹¹ m; virus ≈ 1 × 10⁻⁷ m; Earth mass ≈ 5.97 × 10²⁴ kg; Moon mass ≈ 7.35 × 10²² kg; ratio ≈ 81; hydrogen atom ≈ 1 × 10⁻¹⁰ m; Milky Way diameter ≈ 9.5 × 10²⁰ m.

**Story UX:** Slide-in panels with Prev/Next, panel dots, character avatar + city flag chip, vocabulary words underlined with tap-to-define popovers, narration auto-plays per panel (only the paragraph), "Continue to Simulate" appears after panel 6.

---

## 7. Phase 3 — Simulation Design (Learn → Explore → Check)

Each station has three sub-steps, shown as a mini stepper inside the station card:

1. **Learn Card** — rule + one animated worked example + narrated explanation (must be viewed; "Got it" button enables after narration ends or 8 s).
2. **Explore** — the hands-on simulation (randomized targets).
3. **Quick Check** — 3 randomized items; station completes at ≥ 2/3 (unlimited retries with fresh items).

Station tabs mirror the reference repo: `Station A: Decimal Hopper (Concrete)` · `Station B: Scale Zoom (Pictorial)` · `Station C: Notation Forge (Abstract)`.

### 7.1 Station A — "Decimal Hopper" (Concrete) — LO4, LO5, LO6, LO7

**Learn Card:** "Every time the decimal point hops one place, the number changes by a factor of 10. Hop left on a big number → the exponent goes up. Hop right on a tiny number → the exponent goes down."

**Explore:**
- A place-value strip shows a random ordinary number (e.g. `4,700,000` or `0.00036`).
- Student drags (or taps ◀ ▶) the glowing decimal point until exactly one non-zero digit sits before it.
- A live counter shows `× 10ⁿ` updating on each hop; zeros that become unnecessary fade out with a "poof".
- Wrong direction triggers a gentle wobble + Expo tip ("The coefficient must be between 1 and 10").
- 4 random numbers per run (2 large, 2 small).

**Quick Check:** e.g. "How many hops turn 0.0052 into 5.2?" → `3`, then "So 0.0052 = 5.2 × 10^?" → `−3`.

### 7.2 Station B — "Scale Zoom Ruler" (Pictorial) — LO4, LO9, LO12

**Learn Card:** "On a powers-of-ten ruler, each tick is 10 times bigger than the one before. Two objects that are 3 ticks apart differ by a factor of 10³ = 1000."

**Explore:**
- A horizontal logarithmic ruler from 10⁻¹⁰ m to 10²¹ m with a zoom slider.
- 5 random object cards from the pool (hydrogen atom, virus, red blood cell ≈ 8 × 10⁻⁶ m, human hair width ≈ 7 × 10⁻⁵ m, ant ≈ 4 × 10⁻³ m, student ≈ 1.6 × 10⁰ m, Burj Khalifa ≈ 8.3 × 10² m, Everest ≈ 8.8 × 10³ m, Earth diameter ≈ 1.3 × 10⁷ m, Sun diameter ≈ 1.4 × 10⁹ m, Earth–Sun ≈ 1.5 × 10¹¹ m, light-year ≈ 9.5 × 10¹⁵ m, Milky Way ≈ 9.5 × 10²⁰ m).
- Student drags each card to its tick (±1 tick tolerance on Explore; exact on Quick Check).
- On drop, the card shows its scientific notation and the ruler zooms to it.

**Quick Check:** "Order these from smallest to largest" (3 random objects shown only in scientific notation) and "About how many times wider is X than Y?" (power-of-ten answer).

### 7.3 Station C — "Notation Forge" (Abstract) — LO1, LO3, LO8, LO10

**Learn Card:** Laws of exponents as a 4-row animated table:
`aᵐ × aⁿ = aᵐ⁺ⁿ` · `aᵐ ÷ aⁿ = aᵐ⁻ⁿ` · `a⁰ = 1` · `a⁻ⁿ = 1/aⁿ`, plus "Scientific notation: `a × 10ⁿ` with `1 ≤ a < 10`."

**Explore:**
- Forge anvil: coefficient tile tray (digits + decimal point) and an exponent dial (−12 … +26).
- Random target in ordinary notation or a random product/quotient (e.g. `(3 × 10⁴)(5 × 10⁶)`).
- Student forges `a × 10ⁿ`; the forge "glows gold" only when the value is correct AND normalised.
- If the value is correct but not normalised (`15 × 10¹⁰`), the forge shows amber with "Almost! Make the coefficient between 1 and 10."

**Quick Check:** One normalise item, one multiply item, one divide item — all random.

---

## 8. Phase 4 — Practice: Fully Randomized Question System

### 8.1 Randomization Requirements (critical)

| Requirement | Rule |
|---|---|
| Every question random | No fixed question bank. Every question is **generated** from a template + random parameters + random character/context at session start |
| Order random | Question order within a world and option order within an MCQ are shuffled |
| No repeats | No two questions in a session share the same signature (type + values) |
| Fresh retry | Retrying a world generates a completely new set |
| Resume-safe | Session seed is stored so a page refresh restores the same in-progress set (24-hour resume, as in the reference) |
| Valid always | Every generated question passes validation (answer exists, unique correct option, coefficient in range, no floating-point artefacts) |
| Fair distractors | Distractors come from real misconceptions (wrong exponent sign, off-by-one hops, non-normalised coefficient, added instead of multiplied coefficients) |

### 8.2 Question Types (10 generators)

| # | Type key | Input mode | Example (one possible random output) | LO |
|---|---|---|---|---|
| T1 | `index_form` | MCQ | "Priya writes 7 × 7 × 7 × 7 × 7. Which is the index form?" → `7⁵` | LO1 |
| T2 | `evaluate_power` | Number pad | "Evaluate (−3)⁴." → `81` | LO2 |
| T3 | `zero_negative_exp` | MCQ | "What is 10⁻³ as a decimal?" → `0.001` | LO3, LO4 |
| T4 | `to_sci_large` | Notation pad | "The Amazon has about 390,000,000,000 trees. Write this in scientific notation." → `3.9 × 10¹¹` | LO5 |
| T5 | `to_sci_small` | Notation pad | "A red blood cell is 0.000008 m wide. Write it in scientific notation." → `8 × 10⁻⁶` | LO6 |
| T6 | `to_ordinary` | Number pad / MCQ | "Carlos's calculator shows 4.2E−5. Write it as an ordinary number." → `0.000042` | LO7, LO11 |
| T7 | `valid_or_fix` | True/False then fix | "Is 23 × 10⁴ written in scientific notation?" → False → `2.3 × 10⁵` | LO8 |
| T8 | `compare_order` | Drag-to-order / MCQ | "Order from smallest: 4 × 10⁻³, 9 × 10⁻⁴, 1.2 × 10⁻³" | LO9 |
| T9 | `multiply_divide` | Notation pad | "(6 × 10⁵) × (4 × 10⁷) = ?" → `2.4 × 10¹³` | LO10 |
| T10 | `word_problem` | MCQ / Notation pad | "Earth's mass is 5.97 × 10²⁴ kg and the Moon's is 7.35 × 10²² kg. About how many times heavier is Earth?" → `≈ 81` (or `≈ 8 × 10¹`) | LO12 |

### 8.3 World Map — 10 Global Science Worlds (IntelliPlay™)

Each world draws 10 questions from its type mix and difficulty band.

| World | Name | Place | Type mix | Difficulty |
|---|---|---|---|---|
| 1 | CERN Particle Portal | Geneva 🇨🇭 | T1, T2 | Easy |
| 2 | Tokyo Micro Lab | Tokyo 🇯🇵 | T3, T2 | Easy |
| 3 | Amazon Canopy Count | Manaus 🇧🇷 | T4, T6 | Easy–Medium |
| 4 | Great Barrier Reef Lagoon | Queensland 🇦🇺 | T5, T6 | Medium |
| 5 | Sahara Sand Sea | Morocco 🇲🇦 | T6, T4, T5 | Medium |
| 6 | Mumbai Data Hub | Mumbai 🇮🇳 | T7, T6 (E-notation) | Medium |
| 7 | Everest Base Camp | Nepal 🇳🇵 | T8 | Medium–Hard |
| 8 | Houston Mission Control | Houston 🇺🇸 | T9 | Hard |
| 9 | Atacama Star Observatory | Chile 🇨🇱 | T10, T9 | Hard |
| 10 | Galactic Gateway (ISS orbit) | Low Earth orbit 🌍 | All T1–T10 | Hardest |

- **Unlock gate:** ≥ 6/10 correct (1 star) unlocks the next world.
- **Stars:** 6–7 correct = ⭐, 8–9 = ⭐⭐, 10 = ⭐⭐⭐ (max 30 stars, shown as "x / 30 Stars" in the bottom bar exactly like the reference).
- **Bonus Challenge:** 3 stars in a world unlocks 3 extra random "Expo's Challenge" questions (bonus XP only).

### 8.4 Global Context Pools (randomly combined)

- **Names:** John, Mike, Sarah, Emma, Liam, Sofia, Noah, Aisha, Carlos, Yuki, Priya, Lucas, Olivia, Ethan, Fatima, Mateo, Hana, Omar, Chloe, Daniel
- **Contexts:** atoms, viruses, cells, bacteria, hair width, grains of sand, raindrops, insects, building heights, mountain heights, planet diameters, planet distances, star distances, light-years, populations, internet data (bytes), heartbeats in a lifetime, seconds in a century, ocean volume, trees in a rainforest
- **Units:** SI only (m, kg, s, bytes, L); no currency

### 8.5 Language & Notation Display Rules

- Always render exponents as true superscripts (`10⁻⁷`), never `10^-7`, except when teaching E-notation.
- Use "×" (U+00D7), never "x" or "*".
- Large ordinary numbers use comma grouping (`150,000,000,000`); a settings toggle allows thin-space grouping (`150 000 000 000`) for regions that use it.
- Decimal point is ".", with a tooltip noting some countries use ",".

---

## 9. Gamification Design

### 9.1 Reward System (identical mechanics to reference)

- **XP:** 10 (first try) · 7 (second try) · 5 (hint used)
- **Streak 🔥:** consecutive correct answers; +5 XP bonus per correct answer when streak ≥ 5
- **Stars ⭐:** per world (Section 8.3), total out of 30
- **Badges:** 8 (counter "x/8" in bottom bar)

### 9.2 Badges

| Badge | Unlock condition |
|---|---|
| 🔭 **Curious Explorer** | Complete Wonder + Story |
| 🦘 **Decimal Hopper** | Complete Station A |
| ⚒️ **Notation Forger** | Complete all 3 Simulation stations |
| 🏆 **Notation Champion** | ≥ 80% across all Practice worlds attempted (min. 5 worlds) |
| 💎 **Perfect Orbit** | 10/10 in any world |
| 🔥 **Streak Star** | Streak of 10 |
| 🔬 **Tiny Titan** | 5 correct answers involving negative exponents |
| 🌌 **Cosmic Scale Master** | Complete all 6 phases (lesson badge) |

### 9.3 Feedback Mechanics (encouragement-first, no negative scoring)

| Attempt | Visual | Audio (ElevenLabs, pre-generated) |
|---|---|---|
| ✅ Correct | Card bounce, gold glow, "+10 XP" float, streak flame, Expo celebrates | Random from celebration pool, e.g. "Stellar! That's exactly right!" |
| ❌ Attempt 1 | Gentle shake, **Hint 1**: highlights the decimal point and the place-value strip | "Not quite! Count the hops of the decimal point." |
| ❌ Attempt 2 | Stronger shake, **Hint 2**: animated step-by-step hop with exponent counter | "Watch the decimal point move, one hop at a time." |
| ❌ Attempt 3 | Answer revealed with worked solution steps; Expo explains | Generated explanation (dynamic fallback) |

### 9.4 Mascot — Expo

- Rocket-robot with "×10" antenna; moods: idle · curious · happy · thinking · celebrating · encouraging (same mood set as the reference `Mascot.jsx`).
- Appears in Intro, Wonder, Story, every station, feedback overlay, and Reflect.
- "Zoom" animation (scale up/down) whenever exponents change.

---

## 10. Audio & Narration Design

Fully aligned with `audio_generation_pipeline.md`.

### 10.1 Pipeline Summary

1. **Pre-generation (offline):** all fixed lines — Wonder hook, 6 story panels, 3 Learn Cards, 3 station instructions, feedback pools, hint templates, Reflect prompts — generated by `scripts/generate_audio.js` into `public/assets/audio/`, with `src/utils/audioMap.js` auto-written.
2. **Dynamic fallback:** random practice questions and their explanations are not known ahead of time, so they are requested at runtime through the `/api/elevenlabs` proxy with the same voice and style settings, then cached for the session.
3. **Synchronisation:** `narrate(segments)` plays sequentially with a queue symbol; the next segment is preloaded while the current one plays; `stopNarration()` on phase/question change.

### 10.2 Content Policy — Paragraphs & Questions ONLY

> **IMPORTANT:** Titles ("Station A: Decimal Hopper", "World 4 — Great Barrier Reef Lagoon", "Cosmic Scale Explorers") are **never** narrated. Only paragraph text, questions, hints, feedback lines and explanations.

### 10.3 Speech Styles → ElevenLabs Settings (copied exactly)

| Style | Stability | Similarity Boost | Style | Speaker Boost | Used for |
|---|---|---|---|---|---|
| `celebration` | 0.12 | 0.45 | 0.75 | ✅ | Correct answers, badges, world complete |
| `encouragement` | 0.16 | 0.50 | 0.65 | ✅ | Wrong attempts, retries |
| `question` | 0.20 | 0.55 | 0.55 | ✅ | Practice questions, story questions |
| `emphasis` | 0.16 | 0.50 | 0.60 | ✅ | Rules in Learn Cards |
| `thinking` | 0.24 | 0.60 | 0.35 | ✅ | Hints, Expo reasoning aloud |
| `statement` / `instruction` | 0.20 | 0.55 | 0.50 | ✅ | Story panels, station instructions |

### 10.4 Spoken Math Rule

Narration must read notation naturally. The on-screen text and the spoken text come from the **same source string**, converted by one function:

| On screen | Spoken |
|---|---|
| `1.5 × 10¹¹` | "1.5 times 10 to the power of 11" |
| `10⁻⁷` | "10 to the power of negative 7" |
| `7⁵` | "7 to the power of 5" |
| `5.97E24` | "5.97 E 24, which means 5.97 times 10 to the power of 24" |
| `150,000,000,000` | "150 billion" (short scale) |

### 10.5 Narration Script Examples

```javascript
// Wonder
say("Mike typed the distance from Earth to the Sun into the exhibit screen: 150 billion metres. Yuki typed the width of a virus: 0.0000001 metres."),
ask("How can scientists write both numbers quickly and clearly?"),

// Learn Card A
emphasize("Every time the decimal point hops one place, the number changes by a factor of 10."),

// Feedback
cheer("Stellar! That's exactly right!"),
think("Count the hops of the decimal point. Did it move left or right?"),
```

### 10.6 Strict 1:1 Parity

Every narrated line is identical (after the spoken-math conversion) to a paragraph shown on screen. Any text change requires re-running the pipeline workflow (update phrases → generate → clean → update `narration.js` → verify UI string).

---

## 11. UX & Visual Design Requirements (strict match to reference)

### 11.1 Visual Theme — taken from the shipped reference code

| Token | Value (from reference `index.css` / components) |
|---|---|
| Page background | `#0c0e28` with radial gradients `rgba(30,35,90,.4)` top and `rgba(15,17,45,.8)` bottom-right |
| Card / panel | `#191c4d`, border `#2e337d`, `rounded-3xl`, `shadow-2xl` |
| Glass panel | `rgba(25,28,77,.85)` + `backdrop-blur(16px)` + `border white/10` |
| Card hover | border `amber-400/60`, glow `rgba(251,191,36,.15)`, `hover:scale-105` |
| Primary CTA | `.btn-journey` gradient `#fbbf24 → #f59e0b → #f97316`, dark text `slate-950`, `rounded-full` |
| Headline colours | `amber-400` (title), `orange-400` (subtitle), `slate-100` body |
| Accents | cyan-400 (info), rose-400 (time/heart), purple-300 (badges), teal brand `#14b8a6` |
| Fonts | **Fredoka** (headings, buttons) + **Nunito** (body) |
| Animations | `bounce-short`, `pulse-glow` (teal), `float` (6 px), shake, XP float-up |
| Background | `FloatingNumbersBackground` — floating `10³`, `×10`, `10⁻⁶`, `aⁿ`, `E23` glyphs instead of clock numbers |

### 11.2 Layout (mirrors reference)

- **Top:** `ProgressMap` — logo, lesson title "Notation", 6-phase dot tracker, audio toggle.
- **Main:** phase content, `max-w-[1350px]`, centred, smooth transitions.
- **Bottom (fixed):** `BottomNavBar` — `⚡ XP` pill · `🔥 Streak` pill · `⭐ x/30 Stars` (centre) · `🏅 Badges x/8` button · **format toggle** (replaces the reference's 12H/24H toggle) cycling **SCI / E** to show answers as `3.2 × 10⁵` or `3.2E5`.
- **Overlays:** `FeedbackOverlay`, `BadgePanel` modal, badge toast.

### 11.3 Primary Visual Components

- **Place-Value Strip:** digit cells with a draggable glowing decimal point and hop arcs.
- **Scale Ruler:** logarithmic SVG ruler with object icons and zoom.
- **Notation Card:** big `a × 10ⁿ` display with coefficient (amber) and exponent (cyan) colour-coded throughout the whole lesson.
- **Notation Pad:** on-screen keypad with digit keys, ".", "−", and a separate exponent field.

### 11.4 Accessibility

- Tap targets ≥ 44 × 44 px; WCAG AA contrast on the dark theme
- Every drag has a tap-tap and keyboard (arrow keys) alternative
- Superscripts also carry `aria-label` with the spoken form
- Captions toggle shows the narrated paragraph text
- No mandatory timers; `prefers-reduced-motion` disables floating background and zoom animations

### 11.5 Responsive

- Primary: desktop 1024 px+ and tablet 768 px+ (classroom)
- Mobile 375 px+: single column; Scale Ruler becomes vertical; Notation Pad docks at bottom

---

## 12. Content Requirements

- **Simulation visuals:** SVG/CSS only (no external images except the 6 story panels, generated in the same illustration style as the reference `public/assets/images/story/panel1–6.png`).
- **Question coverage:** all 12 LOs appear across the 10 worlds; each session contains ≥ 8 questions per LO group.
- **Word-problem formats:** measurement, population/count, data size, comparison ("how many times"), calculator readout.
- **Facts:** every real-world value is rounded and sourced from a facts table in `storyContent.js` (Section 6 values).

---

## 13. Success Criteria (v1.0)

| Area | Criterion |
|---|---|
| Functional | All 6 phases complete end-to-end; Practice locked until Simulate complete |
| Randomness | 1,000 simulated sessions: 0 invalid questions, 0 duplicate signatures within a session |
| Maths accuracy | 0 floating-point display errors (e.g. no `2.4000000000000004 × 10¹³`) |
| Audio | 100% of fixed lines pre-generated; dynamic lines start playing in < 2 s on 4G |
| UI parity | Side-by-side review against `grade5-time-intervals.vercel.app` passes for colours, fonts, card styles, nav bar, intro layout |
| Performance | Lighthouse Performance ≥ 85, Accessibility ≥ 90 |
| Learning | Pilot: post-quiz average ≥ 20 percentage points above pre-quiz |

---

## 14. Out of Scope (v1.0)

- Significant figures and rounding rules beyond "round to 2 decimal places in the coefficient"
- Fractional/rational exponents and surds
- Engineering notation and SI prefixes (beyond a tooltip mention)
- Teacher dashboard, accounts, server-side progress storage
- Multiplayer/leaderboards across students
- Languages other than English (pipeline is multilingual-ready for v2)
