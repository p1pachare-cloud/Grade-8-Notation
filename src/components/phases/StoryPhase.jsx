import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, MapPin, Box, Image as ImageIcon } from 'lucide-react';
import Mascot from '../Mascot';
import { STORY_PANELS, VOCAB_GLOSSARY } from '../../data/storyContent';
import { getStoryPanelNarration } from '../../utils/narration';
import { narrate } from '../../utils/audio';

export default function StoryPhase({ onNext, audioEnabled }) {
  const [panelIndex, setPanelIndex] = useState(0);
  const [viewMode, setViewMode] = useState('image'); // 'image' | 'interactive'
  const [activeVocab, setActiveVocab] = useState(null);
  const panel = STORY_PANELS[panelIndex];

  useEffect(() => {
    setActiveVocab(null);
    narrate(getStoryPanelNarration(panelIndex), audioEnabled);
  }, [panelIndex, audioEnabled]);

  const handleNext = () => {
    if (panelIndex < STORY_PANELS.length - 1) {
      setPanelIndex((prev) => prev + 1);
    } else {
      onNext();
    }
  };

  const handlePrev = () => {
    if (panelIndex > 0) {
      setPanelIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="phase-container story-phase">
      <div className="glass-card phase-card">
        <div className="phase-header">
          <div>
            <span className="phase-tag">PHASE 2 — STORY</span>
            <h2>The Atoms-to-Galaxies Exhibit</h2>
          </div>

          <div className="panel-dots">
            {STORY_PANELS.map((p, idx) => (
              <button
                key={p.id}
                className={`panel-dot ${idx === panelIndex ? 'active' : ''}`}
                onClick={() => setPanelIndex(idx)}
                title={`Panel ${idx + 1}: ${p.title}`}
              />
            ))}
          </div>
        </div>

        <div className="story-content-wrapper">
          {/* Visual Showcase Card */}
          <div className="story-visual-card">
            <div className="story-card-top-bar">
              <div className="story-location-badge">
                <MapPin size={16} />
                <span>{panel.location}</span>
              </div>

              <div className="story-view-toggle">
                <button
                  className={`story-toggle-btn ${viewMode === 'image' ? 'active' : ''}`}
                  onClick={() => setViewMode('image')}
                >
                  <ImageIcon size={14} />
                  <span>Story Art</span>
                </button>
                <button
                  className={`story-toggle-btn ${viewMode === 'interactive' ? 'active' : ''}`}
                  onClick={() => setViewMode('interactive')}
                >
                  <Box size={14} />
                  <span>Notation Model</span>
                </button>
              </div>

              <div className="panel-counter-badge">
                <span>Panel {panelIndex + 1} of {STORY_PANELS.length}</span>
              </div>
            </div>

            <div className="visual-graphic-container">
              {viewMode === 'image' && panel.image ? (
                <img
                  src={panel.image}
                  alt={panel.title}
                  className="story-panel-img"
                  onError={() => setViewMode('interactive')}
                />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {panel.visualType === 'worldMap' && (
                  <svg width="320" height="220" viewBox="0 0 320 220">
                    <ellipse cx="160" cy="110" rx="135" ry="85" fill="rgba(0,229,255,0.06)" stroke="#283593" strokeWidth="2" strokeDasharray="5,5" />
                    <ellipse cx="160" cy="110" rx="90" ry="55" fill="none" stroke="#3f51b5" strokeWidth="1.5" />
                    {[
                      [70, 75], [95, 95], [145, 65], [160, 82], [175, 70], [200, 105],
                      [235, 105], [265, 82], [275, 165], [165, 155], [115, 150], [85, 120],
                    ].map(([cx, cy], i) => (
                      <g key={i}>
                        <circle cx={cx} cy={cy} r="5" fill="#00e5ff" />
                        <circle cx={cx} cy={cy} r="9" fill="none" stroke="#ffd54f" strokeWidth="1" strokeDasharray="2,2" />
                      </g>
                    ))}
                    <text x="160" y="114" fill="#ffd54f" textAnchor="middle" fontSize="15" fontWeight="bold">
                      12 Cities · Global Science Squad
                    </text>
                  </svg>
                )}

                {panel.visualType === 'zeroOverflow' && (
                  <svg width="320" height="220" viewBox="0 0 320 220">
                    <rect x="20" y="36" width="280" height="54" rx="12" fill="rgba(239,83,80,0.18)" stroke="#ef5350" strokeWidth="2" />
                    <text x="160" y="58" fill="#ef9a9a" textAnchor="middle" fontSize="12" fontWeight="bold">Liam’s Label (10 zeros — oops!)</text>
                    <text x="160" y="79" fill="#ffffff" textAnchor="middle" fontSize="17" fontWeight="800">15,000,000,000 m</text>

                    <rect x="20" y="122" width="280" height="54" rx="12" fill="rgba(76,175,80,0.18)" stroke="#4caf50" strokeWidth="2" />
                    <text x="160" y="144" fill="#81c784" textAnchor="middle" fontSize="12" fontWeight="bold">Mike’s Check (11 places!)</text>
                    <text x="160" y="165" fill="#ffffff" textAnchor="middle" fontSize="17" fontWeight="800">150,000,000,000 m</text>
                  </svg>
                )}

                {panel.visualType === 'decimalHopBig' && (
                  <svg width="320" height="220" viewBox="0 0 320 220">
                    <text x="160" y="66" fill="#ffffff" textAnchor="middle" fontSize="20" fontWeight="800">
                      150,000,000,000.
                    </text>
                    <path d="M 248 76 Q 155 112 72 76" fill="none" stroke="#00e5ff" strokeWidth="2.5" strokeDasharray="5,3" />
                    <text x="160" y="122" fill="#00e5ff" textAnchor="middle" fontSize="13" fontWeight="bold">
                      ← 11 hops left
                    </text>
                    <rect x="65" y="140" width="190" height="48" rx="14" fill="rgba(255,213,79,0.16)" stroke="#ffd54f" strokeWidth="2" />
                    <text x="160" y="170" fill="#ffd54f" textAnchor="middle" fontSize="22" fontWeight="900">
                      1.5 × 10¹¹ m
                    </text>
                  </svg>
                )}

                {panel.visualType === 'microscopeHop' && (
                  <svg width="320" height="220" viewBox="0 0 320 220">
                    <text x="160" y="66" fill="#ffffff" textAnchor="middle" fontSize="21" fontWeight="800">
                      0.0000001
                    </text>
                    <path d="M 118 76 Q 170 112 222 76" fill="none" stroke="#ff4081" strokeWidth="2.5" strokeDasharray="5,3" />
                    <text x="170" y="122" fill="#ff4081" textAnchor="middle" fontSize="13" fontWeight="bold">
                      7 hops right →
                    </text>
                    <rect x="65" y="140" width="190" height="48" rx="14" fill="rgba(0,229,255,0.14)" stroke="#00e5ff" strokeWidth="2" />
                    <text x="160" y="170" fill="#00e5ff" textAnchor="middle" fontSize="22" fontWeight="900">
                      1 × 10⁻⁷ m
                    </text>
                  </svg>
                )}

                {panel.visualType === 'calculatorBalance' && (
                  <svg width="320" height="220" viewBox="0 0 320 220">
                    <rect x="45" y="28" width="230" height="58" rx="12" fill="#0b0826" stroke="#00e5ff" strokeWidth="2" />
                    <text x="160" y="64" fill="#00e676" textAnchor="middle" fontSize="24" fontWeight="900" fontFamily="monospace">
                      5.97E24
                    </text>
                    <text x="160" y="116" fill="#ffd54f" textAnchor="middle" fontSize="15" fontWeight="800">
                      Earth: 5.97 × 10²⁴ kg
                    </text>
                    <text x="160" y="144" fill="#00e5ff" textAnchor="middle" fontSize="15" fontWeight="800">
                      Moon: 7.35 × 10²² kg
                    </text>
                    <text x="160" y="178" fill="#81c784" textAnchor="middle" fontSize="14" fontWeight="700">
                      Earth is ≈ 81 times heavier!
                    </text>
                  </svg>
                )}

                {panel.visualType === 'exhibitWall' && (
                  <svg width="320" height="220" viewBox="0 0 320 220">
                    <line x1="30" y1="120" x2="290" y2="120" stroke="#ffd54f" strokeWidth="3" />
                    {[
                      { x: 45, label: '10⁻¹⁰', name: 'Atom' },
                      { x: 105, label: '10⁻⁷', name: 'Virus' },
                      { x: 165, label: '10⁰', name: 'Student' },
                      { x: 225, label: '10¹¹', name: 'Earth–Sun' },
                      { x: 278, label: '10²⁰', name: 'Galaxy' },
                    ].map((tick, i) => (
                      <g key={i}>
                        <line x1={tick.x} y1="110" x2={tick.x} y2="130" stroke="#00e5ff" strokeWidth="2.5" />
                        <text x={tick.x} y="96" fill="#00e5ff" textAnchor="middle" fontSize="11" fontWeight="800">{tick.label}</text>
                        <text x={tick.x} y="150" fill="#ffffff" textAnchor="middle" fontSize="10">{tick.name}</text>
                      </g>
                    ))}
                    <text x="160" y="190" fill="#81c784" textAnchor="middle" fontSize="14" fontWeight="800">
                      ✨ Whole Universe on One Wall!
                    </text>
                  </svg>
                )}
                </div>
              )}
            </div>
          </div>

          {/* Narrative Dialogue Card */}
          <div className="story-text-card">
            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#00e5ff' }}>
              {panel.character}
            </div>
            <h3 className="story-title">{panel.title}</h3>
            <div className="story-dialog-box">
              <p className="story-body-text">{panel.text}</p>
            </div>

            {panel.vocab && panel.vocab.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Tap a term:</span>
                {panel.vocab.map((term) => (
                  <button
                    key={term}
                    type="button"
                    className="format-toggle-pill"
                    onClick={() => setActiveVocab(activeVocab === term ? null : term)}
                  >
                    {term}
                  </button>
                ))}
              </div>
            )}

            {activeVocab && VOCAB_GLOSSARY[activeVocab] && (
              <div className="hint-card hint-level-2 glass-card" style={{ padding: '10px 14px' }}>
                <strong style={{ color: '#ffd54f', textTransform: 'capitalize' }}>{activeVocab}: </strong>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {VOCAB_GLOSSARY[activeVocab]}
                </span>
              </div>
            )}

            <div className="story-mascot-companion">
              <Mascot mood={panelIndex === 1 ? 'thinking' : panelIndex === 5 ? 'celebrating' : 'curious'} size="medium" />
              <div style={{ display: 'flex', gap: 10, marginLeft: 'auto' }}>
                <button
                  className="btn btn-secondary"
                  onClick={handlePrev}
                  disabled={panelIndex === 0}
                  style={{ opacity: panelIndex === 0 ? 0.4 : 1 }}
                >
                  <ArrowLeft size={18} />
                  <span>Prev</span>
                </button>
                <button className="btn btn-primary" onClick={handleNext}>
                  <span>{panelIndex < STORY_PANELS.length - 1 ? 'Next' : 'Continue to Simulate'}</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

