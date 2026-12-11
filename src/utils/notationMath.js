/**
 * Exact decimal and scientific notation engine backed by BigInt.
 * Value representation: sign * BigInt(digits) * 10^exp
 * where digits has no leading or trailing zeros (except "0" with exp 0).
 */

const SUP = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '-': '⁻',
};

export const toSup = (n) => String(n).split('').map((c) => SUP[c] ?? c).join('');

export function normalize({ sign = 1, digits, exp = 0 }) {
  let d = String(digits).replace(/^0+/, '');
  if (!d) return { sign: 1, digits: '0', exp: 0 };
  let e = exp;
  while (d.endsWith('0')) {
    d = d.slice(0, -1);
    e++;
  }
  return { sign: sign < 0 ? -1 : 1, digits: d, exp: e };
}

export function parseDecimal(input) {
  const s = String(input).replace(/[,\s\u2009]/g, '');
  const m = s.match(/^(-)?(\d*)(?:\.(\d*))?$/);
  if (!m || (!m[2] && !m[3])) {
    throw new Error(`Invalid number: ${input}`);
  }
  const sign = m[1] ? -1 : 1;
  const intPart = m[2] || '';
  const fracPart = m[3] || '';
  const rawDigits = (intPart + fracPart).replace(/^0+/, '');
  if (!rawDigits) return { sign: 1, digits: '0', exp: 0 };
  return normalize({ sign, digits: rawDigits, exp: -fracPart.length });
}

/** Convert exact Value -> { coefficient: "3.2", exponent: 5 } with 1 ≤ |coefficient| < 10 */
export function toScientific(v) {
  const { sign, digits, exp } = normalize(v);
  if (digits === '0') return { coefficient: '0', exponent: 0 };
  const coef = digits[0] + (digits.length > 1 ? '.' + digits.slice(1) : '');
  return {
    coefficient: (sign < 0 ? '-' : '') + coef,
    exponent: exp + digits.length - 1,
  };
}

export function fromScientific(coefficient, exponent) {
  const c = parseDecimal(coefficient);
  return normalize({ ...c, exp: c.exp + Number(exponent) });
}

/** Ordinary notation with optional grouping: 150000000000 -> "150,000,000,000" */
export function toOrdinary(v, group = ',') {
  const { sign, digits, exp } = normalize(v);
  if (digits === '0') return '0';
  let out;
  if (exp >= 0) {
    out = (digits + '0'.repeat(exp)).replace(/\B(?=(\d{3})+(?!\d))/g, group);
  } else {
    const pos = digits.length + exp;
    if (pos > 0) {
      out =
        digits.slice(0, pos).replace(/\B(?=(\d{3})+(?!\d))/g, group) +
        '.' +
        digits.slice(pos);
    } else {
      out = '0.' + '0'.repeat(-pos) + digits;
    }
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

/** Divide, rounding to `sig` significant figures. */
export function divide(a, b, sig = 3) {
  if (b.digits === '0') throw new Error('Division by zero');
  const SCALE = 30n;
  const q = (BigInt(a.digits) * 10n ** SCALE) / BigInt(b.digits);
  return roundSig(
    normalize({
      sign: a.sign * b.sign,
      digits: q.toString(),
      exp: a.exp - b.exp - Number(SCALE),
    }),
    sig
  );
}

export function roundSig(v, sig) {
  const n = normalize(v);
  if (n.digits === '0' || n.digits.length <= sig) return n;
  const drop = n.digits.length - sig;
  let kept = BigInt(n.digits.slice(0, sig));
  if (Number(n.digits[sig]) >= 5) kept += 1n;
  return normalize({ sign: n.sign, digits: kept.toString(), exp: n.exp + drop });
}

export function compare(a, b) {
  const na = normalize(a);
  const nb = normalize(b);
  if (na.digits === '0' && nb.digits === '0') return 0;
  if (na.digits === '0') return nb.sign > 0 ? -1 : 1;
  if (nb.digits === '0') return na.sign > 0 ? 1 : -1;
  if (na.sign !== nb.sign) return na.sign < nb.sign ? -1 : 1;

  const A = toScientific(na);
  const B = toScientific(nb);
  let cmp = 0;
  if (A.exponent !== B.exponent) {
    cmp = A.exponent < B.exponent ? -1 : 1;
  } else {
    const ca = A.coefficient.replace('-', '').replace('.', '');
    const cb = B.coefficient.replace('-', '').replace('.', '');
    const len = Math.max(ca.length, cb.length);
    const pa = ca.padEnd(len, '0');
    const pb = cb.padEnd(len, '0');
    cmp = pa === pb ? 0 : pa < pb ? -1 : 1;
  }
  return na.sign < 0 ? -cmp : cmp;
}

export const equals = (a, b) => compare(a, b) === 0;

/** True only when 1 ≤ |coefficient| < 10 (trailing zeros allowed, e.g. "3.20"). */
export function isNormalizedCoefficient(coefficient) {
  try {
    const stripped = String(coefficient).trim().replace(/^-/, '');
    const c = parseDecimal(stripped);
    return c.digits !== '0' && c.exp + c.digits.length - 1 === 0;
  } catch {
    return false;
  }
}

/** Integer power with BigInt: (-3)^4 -> "81" */
export function intPow(base, exponent) {
  if (exponent < 0) throw new Error('Use fraction display for negative exponents');
  return (BigInt(base) ** BigInt(exponent)).toString();
}

export function formatSci({ coefficient, exponent }, mode = 'sci') {
  return mode === 'e'
    ? `${coefficient}E${exponent}`
    : `${coefficient} × 10${toSup(exponent)}`;
}

/** Exact log10 approximation for Scale Ruler positioning */
export function approxLog10({ coefficient, exponent }) {
  const c = Math.abs(parseFloat(coefficient));
  if (!c) return exponent;
  return exponent + Math.log10(c);
}

