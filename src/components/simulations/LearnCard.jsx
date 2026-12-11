import React, { useState, useEffect } from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { getLearnCardNarration } from '../../utils/narration';
import { narrate } from '../../utils/audio';

export default function LearnCard({ station, stationIdx, audioEnabled, onDone }) {
  const [ready, setReady] = useState(!audioEnabled);

  useEffect(() => {
    let active = true;
    setReady(!audioEnabled);
    const timer = setTimeout(() => {
      if (active) setReady(true);
    }, 6000);

    narrate(getLearnCardNarration(stationIdx), audioEnabled).then(() => {
      if (active) setReady(true);
    });

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [stationIdx, audioEnabled]);

  return (
    <div className="rule-card-container glass-card" style={{ maxWidth: 760, margin: '0 auto', padding: 24 }}>
      <div className="rule-card-header">
        <BookOpen size={20} color="#ffd54f" />
        <h4 className="rule-card-title">Learn First — {station.name}</h4>
      </div>

      <p className="rule-card-explanation" style={{ fontSize: '1.08rem', lineHeight: 1.6, margin: '12px 0' }}>
        {station.learnRule}
      </p>

      <div className="rule-card-symbolic" style={{ fontSize: '1.05rem', padding: '14px 18px' }}>
        <span>{station.learnExample}</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 18 }}>
        <button className="btn btn-primary" onClick={onDone} disabled={!ready}>
          <span>{ready ? 'Got It — Start Explore!' : 'Listening to Rule...'}</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}

