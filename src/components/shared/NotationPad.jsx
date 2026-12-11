import React, { useState } from 'react';
import { Check, Delete } from 'lucide-react';
import { playClick } from '../../utils/audio';

export default function NotationPad({
  onSubmit,
  format = 'sci',
  submitLabel = 'Submit',
}) {
  const [coef, setCoef] = useState('');
  const [exp, setExp] = useState('');
  const [activeField, setActiveField] = useState('coef'); // 'coef' | 'exp'

  const handleDigit = (d) => {
    playClick();
    if (activeField === 'coef') {
      if (coef.length < 8) setCoef((prev) => prev + d);
    } else {
      if (exp.length < 4) setExp((prev) => prev + d);
    }
  };

  const handleDot = () => {
    playClick();
    if (activeField === 'coef' && !coef.includes('.') && coef.length < 8) {
      setCoef((prev) => (prev ? prev + '.' : '0.'));
    }
  };

  const handleNeg = () => {
    playClick();
    if (activeField === 'exp') {
      setExp((prev) => (prev.startsWith('-') ? prev.slice(1) : '-' + prev));
    } else {
      setCoef((prev) => (prev.startsWith('-') ? prev.slice(1) : '-' + prev));
    }
  };

  const handleBackspace = () => {
    playClick();
    if (activeField === 'coef') setCoef((p) => p.slice(0, -1));
    else setExp((p) => p.slice(0, -1));
  };

  const handleClear = () => {
    playClick();
    setCoef('');
    setExp('');
    setActiveField('coef');
  };

  const canSubmit = coef.trim() !== '' && coef.trim() !== '-' && exp.trim() !== '' && exp.trim() !== '-';

  const handleSubmit = () => {
    if (!canSubmit) return;
    onSubmit({ coefficient: coef.trim(), exponent: Number(exp.trim()) });
    setCoef('');
    setExp('');
    setActiveField('coef');
  };

  return (
    <div className="notation-pad-card">
      <div className="notation-pad-preview">
        <button
          type="button"
          className={`np-field-btn coef-field ${activeField === 'coef' ? 'active' : ''}`}
          onClick={() => setActiveField('coef')}
          aria-label="Coefficient input"
        >
          {coef || 'a'}
        </button>

        {format === 'e' ? (
          <span style={{ color: '#ff4081', fontWeight: 800 }}>E</span>
        ) : (
          <span style={{ color: 'var(--text-secondary)' }}>× 10</span>
        )}

        <button
          type="button"
          className={`np-field-btn expo-field ${activeField === 'exp' ? 'active' : ''}`}
          style={format === 'sci' ? { transform: 'translateY(-10px)' } : undefined}
          onClick={() => setActiveField('exp')}
          aria-label="Exponent input"
        >
          {exp || 'n'}
        </button>
      </div>

      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
        Tap <strong className="coef">a</strong> (coefficient) or <strong className="expo">n</strong> (exponent) to type
      </div>

      <div className="numpad-keys-grid" style={{ width: '100%' }}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
          <button key={d} type="button" className="numpad-key" onClick={() => handleDigit(d)}>
            {d}
          </button>
        ))}
        <button
          type="button"
          className="numpad-key"
          onClick={handleDot}
          disabled={activeField !== 'coef'}
          style={{ opacity: activeField === 'coef' ? 1 : 0.4 }}
        >
          .
        </button>
        <button type="button" className="numpad-key" onClick={() => handleDigit('0')}>
          0
        </button>
        <button type="button" className="numpad-key" onClick={handleNeg} title="Toggle negative sign">
          +/−
        </button>
      </div>

      <div style={{ display: 'flex', gap: 10, width: '100%' }}>
        <button type="button" className="btn btn-secondary" style={{ flex: 1, padding: '10px 14px' }} onClick={handleBackspace}>
          <Delete size={18} />
        </button>
        <button type="button" className="btn btn-secondary" style={{ flex: 1, padding: '10px 14px' }} onClick={handleClear}>
          Clear
        </button>
        <button
          type="button"
          className="btn btn-primary"
          style={{ flex: 2, padding: '10px 14px' }}
          onClick={handleSubmit}
          disabled={!canSubmit}
        >
          <Check size={18} />
          <span>{submitLabel}</span>
        </button>
      </div>
    </div>
  );
}

