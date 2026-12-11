import React from 'react';
import { toSpoken } from '../../utils/speech';
import { toSup } from '../../utils/notationMath';

export default function NotationCard({
  coefficient,
  exponent,
  format = 'sci',
  size = 'lg',
  unit = '',
}) {
  const spoken = toSpoken(`${coefficient} × 10${toSup(exponent)}`);

  return (
    <div
      className={`notation-card-display ${size}`}
      aria-label={unit ? `${spoken} ${unit}` : spoken}
    >
      <span className="coef">{coefficient}</span>
      {format === 'e' ? (
        <>
          <span style={{ color: '#ff4081', fontWeight: 800 }}>E</span>
          <span className="expo">{exponent}</span>
        </>
      ) : (
        <>
          <span style={{ color: 'var(--text-secondary)' }}>× 10</span>
          <sup className="expo">{exponent}</sup>
        </>
      )}
      {unit && (
        <span style={{ fontSize: '0.65em', color: 'var(--text-muted)', marginLeft: 4 }}>
          {unit}
        </span>
      )}
    </div>
  );
}

