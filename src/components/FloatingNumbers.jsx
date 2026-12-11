import React from 'react';

const SYMBOLS = [
  '10³',
  '×10',
  '10⁻⁶',
  'aⁿ',
  '1.5×10¹¹',
  '5.97E24',
  '10⁰ = 1',
  'a⁻ⁿ',
  '10²⁰',
  '1 ≤ a < 10',
  '10⁻¹⁰',
  '×10⁻⁷',
];

export default function FloatingNumbers() {
  return (
    <div className="floating-numbers" aria-hidden="true">
      {SYMBOLS.map((sym, i) => {
        const top = (i * 9 + 4) % 92;
        const left = (i * 15 + 3) % 94;
        const duration = 20 + (i % 6) * 5;
        const delay = (i * 2.1) % 12;
        return (
          <span
            key={i}
            className="floating-number"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
            }}
          >
            {sym}
          </span>
        );
      })}
    </div>
  );
}

