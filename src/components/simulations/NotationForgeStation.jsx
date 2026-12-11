import React, { useState, useMemo } from 'react';
import { CheckCircle2 } from 'lucide-react';
import NotationPad from '../shared/NotationPad';
import { GENERATORS } from '../../utils/questionGenerator';
import { CONTEXT_POOLS } from '../../data/contextPools';
import { mulberry32 } from '../../utils/rng';
import { checkAnswer } from '../../utils/answerCheck';
import { formatSci } from '../../utils/notationMath';
import { playChime, playBuzz } from '../../utils/audio';

function buildForgeTargets(seed) {
  const rng = mulberry32((seed ^ 0xf049e) >>> 0);
  return [
    GENERATORS.T4(rng, 1, CONTEXT_POOLS),
    GENERATORS.T5(rng, 1, CONTEXT_POOLS),
    GENERATORS.T9(rng, 1, CONTEXT_POOLS),
    GENERATORS.T9(rng, 2, CONTEXT_POOLS),
  ];
}

export default function NotationForgeStation({
  seed = 12345,
  notationFormat = 'sci',
  onExploreDone,
}) {
  const targets = useMemo(() => buildForgeTargets(seed), [seed]);
  const [idx, setIdx] = useState(0);
  const [forgeState, setForgeState] = useState('idle'); // 'idle' | 'amber' | 'gold' | 'shake'
  const [message, setMessage] = useState('');

  const cur = targets[idx];

  const handleForgeSubmit = (input) => {
    const res = checkAnswer(cur, input);
    if (res.isCorrect) {
      playChime();
      setForgeState('gold');
      setMessage(`Forged! ${formatSci(cur.answer, notationFormat)} is exact and normalised!`);
    } else if (res.status === 'almost') {
      playBuzz();
      setForgeState('amber');
      setMessage(res.feedback);
    } else {
      playBuzz();
      setForgeState('shake');
      setMessage(cur.hint1);
      setTimeout(() => setForgeState((s) => (s === 'shake' ? 'idle' : s)), 450);
    }
  };

  const handleNext = () => {
    if (idx + 1 < targets.length) {
      setIdx((i) => i + 1);
      setForgeState('idle');
      setMessage('');
    } else {
      onExploreDone();
    }
  };

  const anvilClass =
    forgeState === 'gold'
      ? 'forge-anvil forge-gold'
      : forgeState === 'amber'
      ? 'forge-anvil forge-amber'
      : forgeState === 'shake'
      ? 'forge-anvil shake'
      : 'forge-anvil';

  return (
    <div className={anvilClass} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <div style={{ fontWeight: 800, color: '#ffd54f' }}>
        Forge Challenge {idx + 1} of {targets.length}
      </div>

      <h3 className="question-text-title" style={{ textAlign: 'center', margin: 0 }}>
        {cur.questionText}
      </h3>

      {forgeState !== 'gold' ? (
        <NotationPad onSubmit={handleForgeSubmit} format={notationFormat} submitLabel="Forge Notation" />
      ) : (
        <button className="btn btn-primary" onClick={handleNext}>
          <CheckCircle2 size={18} />
          <span>{idx + 1 < targets.length ? 'Next Forge Target' : 'Continue to Quick Check'}</span>
        </button>
      )}

      {message && (
        <div
          style={{
            fontWeight: 700,
            color: forgeState === 'gold' ? '#81c784' : forgeState === 'amber' ? '#ffd54f' : '#ff8a65',
            textAlign: 'center',
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}

