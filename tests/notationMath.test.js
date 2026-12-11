import { describe, it, expect } from 'vitest';
import {
  parseDecimal,
  toScientific,
  fromScientific,
  toOrdinary,
  multiply,
  divide,
  compare,
  isNormalizedCoefficient,
  intPow,
  formatSci,
} from '../src/utils/notationMath.js';
import { toSpoken } from '../src/utils/speech.js';

describe('notationMath engine', () => {
  it('parses and converts small decimals exactly', () => {
    const v = parseDecimal('0.00036');
    expect(toScientific(v)).toEqual({ coefficient: '3.6', exponent: -4 });
    expect(toOrdinary(v)).toBe('0.00036');
  });

  it('parses and formats large numbers without float errors', () => {
    const v = parseDecimal('150,000,000,000');
    expect(toScientific(v)).toEqual({ coefficient: '1.5', exponent: 11 });
    expect(toOrdinary(v)).toBe('150,000,000,000');
  });

  it('multiplies (6 × 10^5) × (4 × 10^7) exactly', () => {
    const a = fromScientific('6', 5);
    const b = fromScientific('4', 7);
    const prod = toScientific(multiply(a, b));
    expect(prod).toEqual({ coefficient: '2.4', exponent: 13 });
  });

  it('compares scientific values accurately', () => {
    const a = fromScientific('9', -4);
    const b = fromScientific('1.2', -3);
    const c = fromScientific('4', -3);
    expect(compare(a, b)).toBe(-1);
    expect(compare(b, c)).toBe(-1);
    expect(compare(c, a)).toBe(1);
  });

  it('checks normalized coefficients strictly', () => {
    expect(isNormalizedCoefficient('1')).toBe(true);
    expect(isNormalizedCoefficient('3.20')).toBe(true);
    expect(isNormalizedCoefficient('9.99')).toBe(true);
    expect(isNormalizedCoefficient('10')).toBe(false);
    expect(isNormalizedCoefficient('0.5')).toBe(false);
    expect(isNormalizedCoefficient('23')).toBe(false);
  });

  it('evaluates integer powers with BigInt', () => {
    expect(intPow(-3, 4)).toBe('81');
    expect(intPow(-2, 5)).toBe('-32');
    expect(intPow(17, 0)).toBe('1');
  });

  it('formats sci and E-notation', () => {
    expect(formatSci({ coefficient: '3.2', exponent: 5 }, 'sci')).toBe('3.2 × 10⁵');
    expect(formatSci({ coefficient: '3.2', exponent: 5 }, 'e')).toBe('3.2E5');
  });

  it('converts notation to spoken text', () => {
    expect(toSpoken('1.5 × 10¹¹')).toBe('1.5 times 10 to the power of 11');
    expect(toSpoken('10⁻⁷')).toBe('10 to the power of negative 7');
    expect(toSpoken('5.97E24')).toBe('5.97 E 24, which means 5.97 times 10 to the power of 24');
  });
});

