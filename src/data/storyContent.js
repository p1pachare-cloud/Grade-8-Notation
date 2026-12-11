export const SQUAD_CAST = [
  { name: 'John', city: 'London', flag: '🇬🇧', role: 'Team captain, keeps the exhibit plan' },
  { name: 'Mike', city: 'New York', flag: '🇺🇸', role: 'Space data — distances to planets and stars' },
  { name: 'Sarah', city: 'Sydney', flag: '🇦🇺', role: 'Ocean life — plankton and coral' },
  { name: 'Emma', city: 'Toronto', flag: '🇨🇦', role: 'Designs the exhibit labels' },
  { name: 'Liam', city: 'Dublin', flag: '🇮🇪', role: 'Keeps miscounting zeros' },
  { name: 'Sofia', city: 'Madrid', flag: '🇪🇸', role: 'Human body — cells and blood' },
  { name: 'Noah', city: 'Cape Town', flag: '🇿🇦', role: 'Wildlife populations' },
  { name: 'Aisha', city: 'Dubai', flag: '🇦🇪', role: 'Engineering — tallest buildings, materials' },
  { name: 'Carlos', city: 'Mexico City', flag: '🇲🇽', role: 'Calculator wizard who discovers E-notation' },
  { name: 'Yuki', city: 'Tokyo', flag: '🇯🇵', role: 'Microscopes — viruses and atoms' },
  { name: 'Priya', city: 'Bengaluru', flag: '🇮🇳', role: 'World populations and data' },
  { name: 'Lucas', city: 'São Paulo', flag: '🇧🇷', role: 'Rainforest — counting trees and insects' },
];

export const VOCAB_GLOSSARY = {
  exponent: 'The small raised number (e.g. 11 in 10¹¹) that tells how many times to multiply the base by itself.',
  'scientific notation': 'Writing a number as a × 10ⁿ where 1 ≤ a < 10 and n is an integer. Also called standard form.',
  'negative exponent': 'An exponent less than 0 (like 10⁻⁷), meaning repeated division by 10 (a tiny number between 0 and 1).',
  'E-notation': 'Calculator shorthand for scientific notation, where E stands for "× 10^", e.g. 5.97E24 = 5.97 × 10²⁴.',
  coefficient: 'The front number a in a × 10ⁿ, which must be at least 1 and less than 10.',
  'order of magnitude': 'The power of 10 closest to a number — each step is 10 times larger or smaller.',
};

export const WONDER_CONTENT = {
  location: 'New York & Tokyo · Live Squad Call 🛰️',
  hook: 'Mike typed the distance from Earth to the Sun into the exhibit screen: 150,000,000,000 metres. Yuki typed the width of a virus: 0.0000001 metres. The labels do not fit, and nobody can count the zeros.',
  question: 'How can scientists write both numbers quickly and clearly?',
  mascotLine: 'Let us discover the power of notation — from atoms to galaxies!',
};

export const STORY_PANELS = [
  {
    id: 1,
    title: 'The Global Science Squad',
    location: '12 Cities Worldwide 🌍',
    character: 'John · London 🇬🇧',
    image: '/story/story_panel_1.jpg',
    visualType: 'worldMap',
    text: 'Twelve friends from twelve cities form the Global Science Squad. Their exhibit, From Atoms to Galaxies, must show the size of everything from a hydrogen atom to the Milky Way on one wall.',
    vocab: [],
  },
  {
    id: 2,
    title: 'Too Many Zeros!',
    location: 'Dublin & New York 🇮🇪🇺🇸',
    character: 'Liam & Mike',
    image: '/story/story_panel_2.jpg',
    visualType: 'zeroOverflow',
    text: 'Liam writes the Earth-to-Sun distance as 15,000,000,000 metres. Mike frowns: You dropped a zero! It is 150,000,000,000. Counting zeros is slow and easy to get wrong.',
    vocab: [],
  },
  {
    id: 3,
    title: 'Expo’s Decimal Hop',
    location: 'Toronto Design Studio 🇨🇦',
    character: 'Emma & Expo',
    image: '/story/story_panel_3.jpg',
    visualType: 'decimalHopBig',
    text: 'Expo zooms in: 150,000,000,000 is 1.5 multiplied by ten, eleven times. So we write it as 1.5 × 10¹¹. The 11 is the exponent — it tells us how many times we multiply by 10.',
    vocab: ['exponent', 'scientific notation'],
  },
  {
    id: 4,
    title: 'Shrinking to a Virus',
    location: 'Tokyo Micro Lab 🇯🇵',
    character: 'Yuki',
    image: '/story/story_panel_4.jpg',
    visualType: 'microscopeHop',
    text: 'Yuki’s virus is 0.0000001 metres wide. This time the decimal point hops 7 places to the right, so the exponent is negative: 1 × 10⁻⁷ metres. Negative exponents mean tiny numbers!',
    vocab: ['negative exponent'],
  },
  {
    id: 5,
    title: 'Calculator E-Notation',
    location: 'Mexico City & Madrid 🇲🇽🇪🇸',
    character: 'Carlos & Sofia',
    image: '/story/story_panel_5.jpg',
    visualType: 'calculatorBalance',
    text: 'Carlos multiplies on his calculator and sees 5.97E24. That is 5.97 × 10²⁴ kilograms — the mass of Earth! Sofia adds that the Moon’s mass is 7.35 × 10²² kg. Earth is about 81 times heavier.',
    vocab: ['E-notation'],
  },
  {
    id: 6,
    title: 'The Universe on One Wall',
    location: 'International Science Fair 🏛️',
    character: 'Global Science Squad',
    image: '/story/story_panel_6.jpg',
    visualType: 'exhibitWall',
    text: 'The exhibit wall finally fits: every label is short, clear, and easy to compare. From 10⁻¹⁰ to 10²¹ — notation lets the whole universe fit on one wall!',
    vocab: ['order of magnitude'],
  },
];

export const STATIONS = [
  {
    id: 'decimal_hopper',
    icon: '🦘',
    tag: 'Station A · Concrete',
    name: 'Decimal Hopper',
    desc: 'Hop the decimal point on a place-value strip and watch powers of 10 tick live.',
    instruction: 'Move the glowing decimal point until exactly one non-zero digit sits in front of it.',
    learnRule: 'Every time the decimal point hops one place, the number changes by a factor of 10. Hop left on a big number and the exponent goes up. Hop right on a tiny number and the exponent goes down.',
    learnExample: '4,700,000 → hop 6 places left → 4.7 × 10⁶   |   0.00036 → hop 4 places right → 3.6 × 10⁻⁴',
  },
  {
    id: 'scale_zoom',
    icon: '📏',
    tag: 'Station B · Pictorial',
    name: 'Scale Zoom Ruler',
    desc: 'Place atoms, cells, mountains, and galaxies on a zoomable powers-of-ten ruler.',
    instruction: 'Place each object on its matching power-of-ten tick on the cosmic scale ruler.',
    learnRule: 'On a powers-of-ten ruler, each tick is 10 times bigger than the one before. Two objects that are 3 ticks apart differ by a factor of 10³ = 1000.',
    learnExample: 'Virus (10⁻⁷ m) to Ant (10⁻³ m) is 4 ticks apart → an ant is about 10⁴ = 10,000 times wider!',
  },
  {
    id: 'notation_forge',
    icon: '⚒️',
    tag: 'Station C · Abstract',
    name: 'Notation Forge',
    desc: 'Forge normalised scientific notation and apply the laws of exponents.',
    instruction: 'Build the exact normalised scientific notation with a coefficient between 1 and 10.',
    learnRule: 'Laws of exponents: aᵐ × aⁿ = aᵐ⁺ⁿ, aᵐ ÷ aⁿ = aᵐ⁻ⁿ, a⁰ = 1, and a⁻ⁿ = 1/aⁿ. Scientific notation always has 1 ≤ a < 10.',
    learnExample: '(6 × 10⁵) × (4 × 10⁷) = 24 × 10¹² → re-normalise → 2.4 × 10¹³',
  },
];

export const REFLECT_PROMPT =
  'Pick the tiniest and the biggest thing you can think of. Write each one in scientific notation and tell Expo why notation helps.';

