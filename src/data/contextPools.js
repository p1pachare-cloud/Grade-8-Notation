export const NAMES = [
  'John', 'Mike', 'Sarah', 'Emma', 'Liam', 'Sofia', 'Noah', 'Aisha',
  'Carlos', 'Yuki', 'Priya', 'Lucas', 'Olivia', 'Ethan', 'Fatima',
  'Mateo', 'Hana', 'Omar', 'Chloe', 'Daniel',
];

export const LARGE_SCENES = [
  '{name} records {v} stars in a deep-space telescope photo.',
  '{name} estimates a forest has {v} trees.',
  '{name} checks a data centre storing {v} bytes of science logs.',
  '{name} measures the distance to a probe as {v} metres.',
  '{name} counts {v} grains of sand in a coastal survey.',
  '{name} estimates {v} raindrops fell during a monsoon.',
];

export const SMALL_SCENES = [
  '{name} measures a virus width of {v} metres under a microscope.',
  '{name} weighs a speck of cosmic dust at {v} kilograms.',
  '{name} times a laser pulse lasting {v} seconds.',
  '{name} measures a microchip wire {v} metres wide.',
  '{name} samples a bacterium {v} metres long.',
  '{name} measures a water droplet diameter of {v} metres.',
];

export const SCALE_OBJECTS = [
  { id: 'hydrogen', name: 'Hydrogen Atom', icon: '⚛️', coefficient: '1', exponent: -10, unit: 'm' },
  { id: 'virus', name: 'Virus', icon: '🦠', coefficient: '1', exponent: -7, unit: 'm' },
  { id: 'rbc', name: 'Red Blood Cell', icon: '🩸', coefficient: '8', exponent: -6, unit: 'm' },
  { id: 'hair', name: 'Human Hair Width', icon: '🧵', coefficient: '7', exponent: -5, unit: 'm' },
  { id: 'ant', name: 'Ant', icon: '🐜', coefficient: '4', exponent: -3, unit: 'm' },
  { id: 'student', name: 'Grade 8 Student', icon: '🧑‍🔬', coefficient: '1.6', exponent: 0, unit: 'm' },
  { id: 'burj', name: 'Burj Khalifa', icon: '🏙️', coefficient: '8.3', exponent: 2, unit: 'm' },
  { id: 'everest', name: 'Mount Everest', icon: '🏔️', coefficient: '8.8', exponent: 3, unit: 'm' },
  { id: 'earth', name: 'Earth Diameter', icon: '🌍', coefficient: '1.3', exponent: 7, unit: 'm' },
  { id: 'sun', name: 'Sun Diameter', icon: '☀️', coefficient: '1.4', exponent: 9, unit: 'm' },
  { id: 'earth_sun', name: 'Earth–Sun Distance', icon: '🛰️', coefficient: '1.5', exponent: 11, unit: 'm' },
  { id: 'lightyear', name: 'Light-Year', icon: '✨', coefficient: '9.5', exponent: 15, unit: 'm' },
  { id: 'milkyway', name: 'Milky Way Diameter', icon: '🌌', coefficient: '9.5', exponent: 20, unit: 'm' },
];

export const FACTS_COMPARE = [
  { aName: 'Earth', aCoef: '5.97', aExp: 24, bName: 'the Moon', bCoef: '7.35', bExp: 22, prop: 'mass', unit: 'kg' },
  { aName: 'the Sun', aCoef: '1.4', aExp: 9, bName: 'Earth', bCoef: '1.3', bExp: 7, prop: 'diameter', unit: 'm' },
  { aName: 'Mount Everest', aCoef: '8.8', aExp: 3, bName: 'a Grade 8 student', bCoef: '1.6', bExp: 0, prop: 'height', unit: 'm' },
  { aName: 'the Earth–Sun distance', aCoef: '1.5', aExp: 11, bName: 'Earth’s diameter', bCoef: '1.3', bExp: 7, prop: 'length', unit: 'm' },
  { aName: 'a red blood cell', aCoef: '8', aExp: -6, bName: 'a virus', bCoef: '1', bExp: -7, prop: 'width', unit: 'm' },
  { aName: 'an ant', aCoef: '4', aExp: -3, bName: 'a human hair', bCoef: '7', bExp: -5, prop: 'width', unit: 'm' },
];

export const CONTEXT_POOLS = {
  names: NAMES,
  largeCountScenes: LARGE_SCENES,
  smallScenes: SMALL_SCENES,
  scaleObjects: SCALE_OBJECTS,
  factsCompare: FACTS_COMPARE,
};

