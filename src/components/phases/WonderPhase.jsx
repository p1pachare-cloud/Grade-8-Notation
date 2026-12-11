import React, { useState, useEffect } from 'react';
import { ArrowRight, HelpCircle } from 'lucide-react';
import Mascot from '../Mascot';
import { WONDER_CONTENT } from '../../data/storyContent';
import { getWonderNarration } from '../../utils/narration';
import { narrate, playClick, playChime } from '../../utils/audio';

export default function WonderPhase({ onNext, audioEnabled }) {
  const [scaleMode, setScaleMode] = useState('earth'); // 'earth' | 'virus'
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    narrate(getWonderNarration(), audioEnabled);
  }, [audioEnabled]);

  const handleReveal = () => {
    playChime();
    setRevealed(true);
  };

  return (
    <div className="phase-container wonder-phase">
      <div className="glass-card phase-card">
        <div className="phase-header">
          <div>
            <span className="phase-tag">PHASE 1 — WONDER</span>
            <h2>The Exhibit Label Overflow!</h2>
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {WONDER_CONTENT.location}
          </span>
        </div>

        <div className="wonder-content-grid">
          {/* Visual Interactive Scale Comparison Display */}
          <div className="wonder-visual-panel">
            <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffd54f' }}>
              {scaleMode === 'earth'
                ? 'Mike’s Screen · Earth–Sun Distance'
                : 'Yuki’s Screen · Width of a Virus'}
            </span>

            <div className="interactive-svg-stage" style={{ width: '100%', maxWidth: 360, height: 240 }}>
              <svg viewBox="0 0 360 220" width="100%" height="100%">
                <defs>
                  <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ffd54f" />
                    <stop offset="100%" stopColor="#ff7043" />
                  </radialGradient>
                </defs>

                {scaleMode === 'earth' ? (
                  <>
                    <circle cx="70" cy="90" r="34" fill="url(#sunGlow)" />
                    <circle cx="290" cy="90" r="14" fill="#00e5ff" />
                    <line
                      x1="108"
                      y1="90"
                      x2="272"
                      y2="90"
                      stroke="#ffd54f"
                      strokeWidth="2.5"
                      strokeDasharray="6,4"
                    />
                    <text x="70" y="142" fill="#ffd54f" fontSize="12" fontWeight="700" textAnchor="middle">
                      Sun
                    </text>
                    <text x="290" y="122" fill="#00e5ff" fontSize="12" fontWeight="700" textAnchor="middle">
                      Earth
                    </text>
                    {/* Overflowing label box */}
                    <rect
                      x="30"
                      y="162"
                      width="300"
                      height="38"
                      rx="10"
                      fill="rgba(239, 83, 80, 0.2)"
                      stroke="#ef5350"
                      strokeWidth="2"
                    />
                    <text x="180" y="186" fill="#ffffff" fontSize="17" fontWeight="800" textAnchor="middle">
                      {revealed ? '1.5 × 10¹¹ m ✓ Fits!' : '150,000,000,000 m … OVERFLOW!'}
                    </text>
                  </>
                ) : (
                  <>
                    <circle cx="180" cy="85" r="46" fill="rgba(0, 230, 118, 0.16)" stroke="#00e676" strokeWidth="2.5" />
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                      const rad = (deg * Math.PI) / 180;
                      return (
                        <line
                          key={deg}
                          x1={180 + Math.cos(rad) * 46}
                          y1={85 + Math.sin(rad) * 46}
                          x2={180 + Math.cos(rad) * 60}
                          y2={85 + Math.sin(rad) * 60}
                          stroke="#00e676"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      );
                    })}
                    <text x="180" y="90" fill="#ffffff" fontSize="14" fontWeight="800" textAnchor="middle">
                      Virus
                    </text>
                    <rect
                      x="30"
                      y="162"
                      width="300"
                      height="38"
                      rx="10"
                      fill="rgba(239, 83, 80, 0.2)"
                      stroke="#ef5350"
                      strokeWidth="2"
                    />
                    <text x="180" y="186" fill="#ffffff" fontSize="17" fontWeight="800" textAnchor="middle">
                      {revealed ? '1 × 10⁻⁷ m ✓ Fits!' : '0.0000001 m … TOO TINY!'}
                    </text>
                  </>
                )}
              </svg>
            </div>

            {/* Toggle between giant & tiny */}
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                className={`btn ${scaleMode === 'earth' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '8px 16px', fontSize: '0.88rem' }}
                onClick={() => {
                  playClick();
                  setScaleMode('earth');
                }}
              >
                ☀️ Giant Distance
              </button>
              <button
                className={`btn ${scaleMode === 'virus' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '8px 16px', fontSize: '0.88rem' }}
                onClick={() => {
                  playClick();
                  setScaleMode('virus');
                }}
              >
                🦠 Tiny Virus
              </button>
            </div>
          </div>

          {/* Wonder Story Hook & Question Card */}
          <div className="wonder-text-panel">
            <div className="wonder-speech-bubble">
              <p className="wonder-lead-text">{WONDER_CONTENT.hook}</p>
              <p className="wonder-question-text" style={{ color: '#ffd54f', fontSize: '1.2rem', marginTop: 10 }}>
                🤔 {WONDER_CONTENT.question}
              </p>
            </div>

            <div className="mystery-angle-box glass-card" style={{ padding: 18, textAlign: 'center' }}>
              <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)', display: 'block' }}>
                {scaleMode === 'earth'
                  ? 'How many zeros are in 150,000,000,000?'
                  : 'How many decimal places are in 0.0000001?'}
              </span>
              <div style={{ fontSize: '2.2rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: '#00e5ff', margin: '8px 0' }}>
                {revealed ? (scaleMode === 'earth' ? '10 zeros → 1.5 × 10¹¹' : '7 places → 1 × 10⁻⁷') : '?'}
              </div>
              {!revealed ? (
                <button className="btn btn-secondary" onClick={handleReveal} style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                  <HelpCircle size={16} />
                  <span>Peek at Scientific Notation</span>
                </button>
              ) : (
                <p style={{ fontSize: '0.88rem', color: '#81c784', margin: 0 }}>
                  Powers of 10 pack all those zeros into a tiny exponent!
                </p>
              )}
            </div>

            {/* Mascot Expo reaction */}
            <div className="wonder-mascot-row" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <Mascot mood={revealed ? 'happy' : 'curious'} size="medium" />
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', fontStyle: 'italic', margin: 0 }}>
                “{WONDER_CONTENT.mascotLine}”
              </p>
            </div>

            <button className="btn btn-primary" onClick={onNext} style={{ alignSelf: 'flex-start', marginTop: 10 }}>
              <span>Enter The Story</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

