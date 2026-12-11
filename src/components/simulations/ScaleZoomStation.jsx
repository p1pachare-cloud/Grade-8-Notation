import React, { useState, useMemo } from 'react';
import { CheckCircle2, ZoomIn, ZoomOut } from 'lucide-react';
import { SCALE_OBJECTS } from '../../data/contextPools';
import { mulberry32, shuffle } from '../../utils/rng';
import { formatSci } from '../../utils/notationMath';
import { playClick, playChime, playBuzz } from '../../utils/audio';

const TICKS = Array.from({ length: 32 }, (_, i) => i - 10); // -10 .. +21

export default function ScaleZoomStation({
  seed = 12345,
  notationFormat = 'sci',
  onExploreDone,
}) {
  const objects = useMemo(() => {
    const rng = mulberry32((seed ^ 0xb0b) >>> 0);
    return shuffle(rng, SCALE_OBJECTS).slice(0, 5);
  }, [seed]);

  const [selectedId, setSelectedId] = useState(objects[0].id);
  const [placed, setPlaced] = useState({}); // id -> exponent
  const [feedback, setFeedback] = useState('');
  const [zoom, setZoom] = useState(1);

  const selectedObj = objects.find((o) => o.id === selectedId);
  const allPlaced = objects.every((o) => placed[o.id] !== undefined);

  const handleTickClick = (exp) => {
    if (!selectedObj || placed[selectedObj.id] !== undefined) return;
    if (Math.abs(exp - selectedObj.exponent) <= 1) {
      playChime();
      const nextPlaced = { ...placed, [selectedObj.id]: selectedObj.exponent };
      setPlaced(nextPlaced);
      setFeedback(`Spot on! ${selectedObj.name} ≈ ${formatSci(selectedObj, notationFormat)} ${selectedObj.unit}`);
      const nextUnplaced = objects.find((o) => nextPlaced[o.id] === undefined);
      if (nextUnplaced) setSelectedId(nextUnplaced.id);
    } else {
      playBuzz();
      setFeedback(
        exp < selectedObj.exponent
          ? `Too small! Try a bigger power of 10 for ${selectedObj.name}.`
          : `Too large! Try a smaller power of 10 for ${selectedObj.name}.`
      );
    }
  };

  return (
    <div className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <span style={{ fontWeight: 800, color: '#ffd54f' }}>
          Placed {Object.keys(placed).length} / {objects.length} Cosmic Objects
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ZoomOut size={16} />
          <input
            type="range"
            min="1"
            max="2.2"
            step="0.2"
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            aria-label="Zoom scale ruler"
          />
          <ZoomIn size={16} />
        </div>
      </div>

      {/* Object Cards */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
        {objects.map((obj) => {
          const isPlaced = placed[obj.id] !== undefined;
          const isSelected = selectedId === obj.id && !isPlaced;
          return (
            <button
              key={obj.id}
              type="button"
              onClick={() => {
                if (!isPlaced) {
                  playClick();
                  setSelectedId(obj.id);
                }
              }}
              className={`station-step-pill ${isPlaced ? 'done' : isSelected ? 'active' : ''}`}
              style={{ padding: '10px 14px', fontSize: '0.92rem' }}
            >
              <span>{obj.icon}</span>
              <span>{obj.name}</span>
              {isPlaced && (
                <span style={{ color: '#00e5ff', marginLeft: 4 }}>
                  ({formatSci(obj, notationFormat)} {obj.unit})
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Logarithmic Ruler */}
      <div style={{ overflowX: 'auto', padding: '12px 0' }}>
        <div style={{ width: `${Math.round(100 * zoom)}%`, minWidth: 680, margin: '0 auto' }}>
          <svg viewBox="0 0 960 140" width="100%" height="140" aria-label="Powers of ten logarithmic ruler">
            <line x1="25" y1="75" x2="935" y2="75" stroke="#ffd54f" strokeWidth="3" />
            {TICKS.map((exp, i) => {
              const x = 30 + (i / (TICKS.length - 1)) * 900;
              const placedHere = objects.filter((o) => placed[o.id] === exp);
              const showLabel = exp % 2 === 0 || exp === -10 || exp === 21 || placedHere.length > 0;
              return (
                <g
                  key={exp}
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleTickClick(exp)}
                >
                  <rect x={x - 13} y="30" width="26" height="80" fill="transparent" />
                  <line
                    x1={x}
                    y1={showLabel ? 60 : 67}
                    x2={x}
                    y2={showLabel ? 90 : 83}
                    stroke={placedHere.length > 0 ? '#00e676' : '#00e5ff'}
                    strokeWidth={showLabel ? 2.5 : 1.5}
                  />
                  {showLabel && (
                    <text x={x} y="112" fill="#e2e8f0" fontSize="11" fontWeight="700" textAnchor="middle">
                      10^{exp}
                    </text>
                  )}
                  {placedHere.map((o, idx) => (
                    <text key={o.id} x={x} y={42 - idx * 16} fontSize="20" textAnchor="middle">
                      {o.icon}
                    </text>
                  ))}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div style={{ textAlign: 'center', minHeight: 24, color: '#00e5ff', fontWeight: 700 }}>
        {feedback || (selectedObj ? `Select the power-of-10 tick for ${selectedObj.icon} ${selectedObj.name}` : '')}
      </div>

      {allPlaced && (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={onExploreDone}>
            <CheckCircle2 size={18} />
            <span>Continue to Quick Check</span>
          </button>
        </div>
      )}
    </div>
  );
}

