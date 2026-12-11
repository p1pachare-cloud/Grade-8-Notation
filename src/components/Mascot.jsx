import React from 'react';

export default function Mascot({ mood = 'idle', size = 'medium', className = '' }) {
  const sizePx = size === 'large' ? 120 : size === 'medium' ? 80 : 50;

  return (
    <div
      className={`mascot-robot mascot-mood-${mood} ${className}`}
      style={{ width: sizePx, height: sizePx }}
      title={`Expo (${mood})`}
    >
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="expoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00e5ff" />
            <stop offset="50%" stopColor="#3f51b5" />
            <stop offset="100%" stopColor="#7c5cbf" />
          </linearGradient>
          <linearGradient id="expoRocketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffd54f" />
            <stop offset="100%" stopColor="#ff7043" />
          </linearGradient>
          <filter id="expoGlow">
            <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ×10 Antenna */}
        <line x1="50" y1="20" x2="50" y2="7" stroke="#ffd54f" strokeWidth="3" strokeLinecap="round" />
        <circle cx="50" cy="6" r="4" fill="#ffd54f" filter="url(#expoGlow)" />
        <text x="64" y="13" fill="#ffd54f" fontSize="9" fontWeight="900" fontFamily="Fredoka, sans-serif">
          ×10
        </text>

        {/* Rocket Fins */}
        <polygon points="22,66 10,84 26,80" fill="url(#expoRocketGrad)" />
        <polygon points="78,66 90,84 74,80" fill="url(#expoRocketGrad)" />

        {/* Rocket Thruster Flame */}
        <polygon points="40,86 50,97 60,86" fill="#ffd54f" opacity="0.9" />

        {/* Rounded Rocket-Robot Body */}
        <rect
          x="22"
          y="20"
          width="56"
          height="66"
          rx="22"
          fill="url(#expoGrad)"
          filter="url(#expoGlow)"
          stroke="#ffffff"
          strokeWidth="2.5"
        />

        {/* Visor Screen */}
        <rect x="28" y="34" width="44" height="30" rx="14" fill="#0b0826" stroke="#00e5ff" strokeWidth="1.5" />

        {/* Eyes based on mood */}
        {mood === 'happy' || mood === 'celebrating' ? (
          <>
            <path d="M 38 47 Q 43 40 48 47" stroke="#00e5ff" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 52 47 Q 57 40 62 47" stroke="#00e5ff" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        ) : mood === 'thinking' || mood === 'curious' ? (
          <>
            <circle cx="42" cy="47" r="3.5" fill="#ffd54f" />
            <ellipse cx="58" cy="45" rx="4.5" ry="2.5" fill="#ffd54f" />
          </>
        ) : (
          <>
            <circle cx="42" cy="47" r="3.5" fill="#00e5ff" />
            <circle cx="58" cy="47" r="3.5" fill="#00e5ff" />
          </>
        )}

        {/* Mouth */}
        {mood === 'celebrating' || mood === 'happy' ? (
          <path d="M 42 55 Q 50 62 58 55" stroke="#ff4081" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        ) : mood === 'thinking' ? (
          <line x1="45" y1="56" x2="55" y2="55" stroke="#ffd54f" strokeWidth="2" strokeLinecap="round" />
        ) : (
          <path d="M 44 55 Q 50 59 56 55" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
        )}

        {/* Side Bolts */}
        <circle cx="19" cy="48" r="3" fill="#ff4081" />
        <circle cx="81" cy="48" r="3" fill="#ff4081" />
      </svg>
    </div>
  );
}

