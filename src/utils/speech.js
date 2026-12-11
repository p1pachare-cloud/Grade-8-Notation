const FROM_SUP = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  '⁻': '-',
};

const supToNum = (s) => Number(s.split('').map((c) => FROM_SUP[c] ?? c).join(''));
const powWord = (n) => (n < 0 ? `negative ${-n}` : `${n}`);

const SCALE_NAMES = [
  '', 'thousand', 'million', 'billion', 'trillion',
  'quadrillion', 'quintillion', 'sextillion', 'septillion', 'octillion',
];

export function largeToWords(numStr) {
  const clean = numStr.replace(/,/g, '');
  if (!/^\d+$/.test(clean) || clean.length < 7) return numStr;
  const groups = [];
  for (let i = clean.length; i > 0; i -= 3) {
    groups.unshift(clean.slice(Math.max(0, i - 3), i));
  }
  const nonZero = groups.map((g, idx) => ({
    val: parseInt(g, 10),
    scale: SCALE_NAMES[groups.length - 1 - idx] || '',
  })).filter((x) => x.val > 0);

  if (nonZero.length <= 2) {
    return nonZero.map((x) => (x.scale ? `${x.val} ${x.scale}` : `${x.val}`)).join(' ');
  }
  return numStr;
}

export function toSpoken(text) {
  if (!text) return '';
  return String(text)
    .replace(
      /(\d+(?:\.\d+)?)E(-?\d+)/g,
      (_, c, e) => `${c} E ${e}, which means ${c} times 10 to the power of ${powWord(+e)}`
    )
    .replace(
      /×\s*10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,
      (_, s) => `times 10 to the power of ${powWord(supToNum(s))}`
    )
    .replace(
      /(\(?-?\d+\)?)([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,
      (_, b, s) => `${b} to the power of ${powWord(supToNum(s))}`
    )
    .replace(/\b\d{1,3}(,\d{3}){2,}\b/g, (m) => largeToWords(m))
    .replace(/×/g, 'times')
    .replace(/÷/g, 'divided by')
    .replace(/≈/g, 'approximately ')
    .replace(/−/g, 'minus ');
}

