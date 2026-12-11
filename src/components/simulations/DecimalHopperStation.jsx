import React, { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import NotationCard from '../shared/NotationCard';
import { mulberry32, randInt } from '../../utils/rng';
import { playClick, playChime } from '../../utils/audio';

function buildTargets(seed) {
  const rng = mulberry32((seed ^ 0xa11ce) >>> 0);
  const items = [];
  for (let i = 0; i < 4; i++) {
    const isLarge = i < 2;
    const d1 = randInt(rng, 1, 9);
    const d2 = randInt(rng, 1, 9);
    if (isLarge) {
      const zeros = randInt(rng, 3, 5);
      const digits = `${d1}${d2}${'0'.repeat(zeros)}`.split('');
      items.push({
        digits,
        origPointPos: digits.length,
        targetPointPos: 1,
        label: `${d1}${d2}${'0'.repeat(zeros)}`,
      });
    } else {
      const zeros = randInt(rng, 2, 4);
      const digits = ['0', ...Array(zeros).fill('0'), String(d1), String(d2)];
      items.push({
        digits,
        origPointPos: 1,
        targetPointPos: 1 + zeros + 1,
        label: `0.${'0'.repeat(zeros)}${d1}${d2}`,
      });
    }
  }
  return items;
}

export default function DecimalHopperStation({
  seed = 12345,
  notationFormat = 'sci',
  onExploreDone,
}) {
  const targets = useMemo(() => buildTargets(seed), [seed]);
  const [idx, setIdx] = useState(0);
  const [pointPos, setPointPos] = useState(targets[0].origPointPos);
  const [solved, setSolved] = useState(false);

  const cur = targets[idx];
  const hops = cur.origPointPos - pointPos;

  // Build current coefficient string from digits and pointPos
  const rawLeft = cur.digits.slice(0, pointPos).join('') || '0';
  const rawRight = cur.digits.slice(pointPos).join('').replace(/0+$/, '');
  const cleanLeft = rawLeft.replace(/^0+(?=\d)/, '') || '0';
  const coefStr = rawRight ? `${cleanLeft}.${rawRight}` : cleanLeft;

  const isCorrectPos = pointPos === cur.targetPointPos;

  const movePoint = (newPos) => {
    if (newPos < 1 || newPos > cur.digits.length || solved) return;
    playClick();
    setPointPos(newPos);
    if (newPos === cur.targetPointPos) {
      playChime();
      setSolved(true);
    }
  };

  const handleNextTarget = () => {
    if (idx + 1 < targets.length) {
      const nextIdx = idx + 1;
      setIdx(nextIdx);
      setPointPos(targets[nextIdx].origPointPos);
      setSolved(false);
    } else {
      onExploreDone();
    }
  };

  return (
    <div
      className="glass-card"
      style={{ padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') movePoint(pointPos - 1);
        if (e.key === 'ArrowRight') movePoint(pointPos + 1);
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', flexWrap: 'wrap', gap: 10 }}>
        <span style={{ fontWeight: 800, color: '#ffd54f' }}>
          Target {idx + 1} of {targets.length}
        </span>
        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Tap a slot or use ◀ ▶ (or arrow keys) until 1 non-zero digit sits left of the dot
        </span>
      </div>

      {/* Place-Value Strip */}
      <div className="place-value-strip" aria-label="Interactive place value strip">
        {cur.digits.map((d, i) => {
          const isLeadingZero = i < pointPos && d === '0' && i < cur.targetPointPos - 1;
          const isTrailingZero = i >= cur.targetPointPos && d === '0' && isCorrectPos;
          const isPoof = isLeadingZero || isTrailingZero;
          const isLeadingDigit = isCorrectPos && i === cur.targetPointPos - 1;

          return (
            <React.Fragment key={i}>
              {i > 0 && (
                <div
                  className="pv-dot-slot"
                  onClick={() => movePoint(i)}
                  role="button"
                  aria-label={`Place decimal point at position ${i}`}
                >
                  <div className={pointPos === i ? 'pv-dot-active' : 'pv-dot-ghost'} />
                </div>
              )}
              <div className={`pv-cell ${isPoof ? 'pv-poof' : ''} ${isLeadingDigit ? 'pv-leading' : ''}`}>
                {d}
              </div>
            </React.Fragment>
          );
        })}
        <div
          className="pv-dot-slot"
          onClick={() => movePoint(cur.digits.length)}
          role="button"
          aria-label={`Place decimal point at end`}
        >
          <div className={pointPos === cur.digits.length ? 'pv-dot-active' : 'pv-dot-ghost'} />
        </div>
      </div>

      {/* Controls & Live Notation */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className="btn btn-secondary" onClick={() => movePoint(pointPos - 1)} disabled={pointPos <= 1 || solved}>
          <ArrowLeft size={18} />
          <span>Hop Left</span>
        </button>

        <NotationCard coefficient={coefStr} exponent={hops} format={notationFormat} size="lg" />

        <button className="btn btn-secondary" onClick={() => movePoint(pointPos + 1)} disabled={pointPos >= cur.digits.length || solved}>
          <span>Hop Right</span>
          <ArrowRight size={18} />
        </button>
      </div>

      <div style={{ fontSize: '0.95rem', color: isCorrectPos ? '#81c784' : 'var(--text-muted)', fontWeight: 700 }}>
        {isCorrectPos
          ? `Perfect! ${Math.abs(hops)} hop${Math.abs(hops) === 1 ? '' : 's'} ${hops >= 0 ? 'left' : 'right'} → 1 ≤ ${coefStr} < 10!`
          : `Hops from start: ${hops >= 0 ? `+${hops} (left)` : `${hops} (right)`}`}
      </div>

      {solved && (
        <button className="btn btn-primary" onClick={handleNextTarget}>
          <CheckCircle2 size={18} />
          <span>{idx + 1 < targets.length ? 'Next Number' : 'Continue to Quick Check'}</span>
        </button>
      )}
    </div>
  );
}

