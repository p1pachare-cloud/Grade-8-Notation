import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, CheckCircle, Lock } from 'lucide-react';
import { STATIONS } from '../../data/storyContent';
import LearnCard from '../simulations/LearnCard';
import QuickCheck from '../simulations/QuickCheck';
import DecimalHopperStation from '../simulations/DecimalHopperStation';
import ScaleZoomStation from '../simulations/ScaleZoomStation';
import NotationForgeStation from '../simulations/NotationForgeStation';
import Mascot from '../Mascot';
import { GENERATORS } from '../../utils/questionGenerator';
import { CONTEXT_POOLS } from '../../data/contextPools';
import { mulberry32 } from '../../utils/rng';
import { getStationInstructionNarration } from '../../utils/narration';
import { narrate } from '../../utils/audio';

export default function SimulatePhase({
  onNext,
  audioEnabled,
  notationFormat = 'sci',
  sessionSeed = 12345,
  simStations,
  dispatch,
}) {
  const [stationIdx, setStationIdx] = useState(0);
  const [step, setStep] = useState('learn'); // 'learn' | 'explore' | 'check'

  const stState = simStations[stationIdx];
  const allDone = simStations.every((s) => s.checkPassed);

  const selectStation = (i) => {
    setStationIdx(i);
    const s = simStations[i];
    if (!s.learnSeen) setStep('learn');
    else if (!s.exploreDone) setStep('explore');
    else setStep('check');
  };

  const handleLearnDone = () => {
    dispatch({ type: 'STATION_LEARN_SEEN', payload: stationIdx });
    setStep('explore');
    narrate(getStationInstructionNarration(stationIdx), audioEnabled);
  };

  const handleExploreDone = () => {
    dispatch({ type: 'STATION_EXPLORE_DONE', payload: stationIdx });
    setStep('check');
  };

  const handleCheckPass = () => {
    dispatch({ type: 'STATION_CHECK_PASSED', payload: stationIdx });
    if (stationIdx < 2) {
      setStationIdx(stationIdx + 1);
      setStep('learn');
    } else {
      try {
        confetti({ particleCount: 80, spread: 80, origin: { y: 0.5 } });
      } catch {}
    }
  };

  const buildCheckQuestions = (idx) => () => {
    const rng = mulberry32((sessionSeed ^ (idx + 1) * 0x9e3779b1 ^ Date.now()) >>> 0);
    if (idx === 0) {
      return [
        GENERATORS.T4(rng, 1, CONTEXT_POOLS),
        GENERATORS.T5(rng, 1, CONTEXT_POOLS),
        GENERATORS.T6(rng, 1, CONTEXT_POOLS),
      ];
    }
    if (idx === 1) {
      return [
        GENERATORS.T8(rng, 1, CONTEXT_POOLS),
        GENERATORS.T10(rng, 1, CONTEXT_POOLS),
        GENERATORS.T8(rng, 2, CONTEXT_POOLS),
      ];
    }
    return [
      GENERATORS.T7(rng, 1, CONTEXT_POOLS),
      GENERATORS.T9(rng, 1, CONTEXT_POOLS),
      GENERATORS.T3(rng, 1, CONTEXT_POOLS),
    ];
  };

  return (
    <div className="phase-container simulate-phase-curious">
      <div className="glass-card simulate-main-card">
        <div className="simulate-phase-top-bar">
          <div className="simulate-title-group">
            <span className="phase-tag">PHASE 3 — SIMULATE (LEARN FIRST)</span>
            <h2 className="simulate-main-title">The Cosmic Scale Laboratory</h2>
            <p className="simulate-tagline">
              Complete all 3 stations (Learn → Explore → Quick Check) to unlock Practice!
            </p>
          </div>

          <div className="simulate-stations-hub three-stations">
            {STATIONS.map((st, i) => {
              const isActive = i === stationIdx;
              const isDone = simStations[i].checkPassed;
              return (
                <div
                  key={st.id}
                  className={`station-hub-card ${isActive ? 'is-active-station' : ''} ${isDone ? 'is-station-done' : ''}`}
                  onClick={() => selectStation(i)}
                >
                  <div className="station-card-icon-row">
                    <span className="station-icon-badge">{st.icon}</span>
                    <span className="station-tag-label">{st.tag}</span>
                    {isDone && <CheckCircle size={16} className="done-check-icon" />}
                  </div>
                  <h4 className="station-hub-name">{st.name}</h4>
                  <p className="station-hub-desc">{st.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mini Stepper: Learn -> Explore -> Check */}
        <div className="station-stepper-bar">
          <button
            type="button"
            className={`station-step-pill ${step === 'learn' ? 'active' : stState.learnSeen ? 'done' : ''}`}
            onClick={() => setStep('learn')}
          >
            1. Learn Card
          </button>
          <button
            type="button"
            className={`station-step-pill ${step === 'explore' ? 'active' : stState.exploreDone ? 'done' : !stState.learnSeen ? 'locked' : ''}`}
            disabled={!stState.learnSeen}
            onClick={() => stState.learnSeen && setStep('explore')}
          >
            {!stState.learnSeen && <Lock size={13} />}
            <span>2. Explore</span>
          </button>
          <button
            type="button"
            className={`station-step-pill ${step === 'check' ? 'active' : stState.checkPassed ? 'done' : !stState.exploreDone ? 'locked' : ''}`}
            disabled={!stState.exploreDone}
            onClick={() => stState.exploreDone && setStep('check')}
          >
            {!stState.exploreDone && <Lock size={13} />}
            <span>3. Quick Check</span>
          </button>
        </div>

        {/* Active Station Stage */}
        <div className="simulation-active-stage">
          {step === 'learn' && (
            <LearnCard
              station={STATIONS[stationIdx]}
              stationIdx={stationIdx}
              audioEnabled={audioEnabled}
              onDone={handleLearnDone}
            />
          )}

          {step === 'explore' && stationIdx === 0 && (
            <DecimalHopperStation
              seed={sessionSeed}
              notationFormat={notationFormat}
              onExploreDone={handleExploreDone}
            />
          )}

          {step === 'explore' && stationIdx === 1 && (
            <ScaleZoomStation
              seed={sessionSeed}
              notationFormat={notationFormat}
              onExploreDone={handleExploreDone}
            />
          )}

          {step === 'explore' && stationIdx === 2 && (
            <NotationForgeStation
              seed={sessionSeed}
              notationFormat={notationFormat}
              onExploreDone={handleExploreDone}
            />
          )}

          {step === 'check' && (
            <QuickCheck
              key={`qc-${stationIdx}`}
              buildQuestions={buildCheckQuestions(stationIdx)}
              notationFormat={notationFormat}
              audioEnabled={audioEnabled}
              onPass={handleCheckPass}
            />
          )}
        </div>

        {/* Bottom Practice Navigation Bar */}
        <div
          className="simulation-bottom-bar glass-card"
          style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Mascot mood={allDone ? 'celebrating' : 'encouraging'} size="small" />
            <div>
              <h4 style={{ color: '#ffd54f', margin: 0 }}>
                {allDone
                  ? 'All 3 Stations Completed! 🎓'
                  : `Station ${stationIdx + 1} of 3: ${STATIONS[stationIdx]?.name}`}
              </h4>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                {allDone
                  ? 'You hold the Notation Forger badge! Practice Phase is unlocked.'
                  : `${simStations.filter((s) => s.checkPassed).length}/3 Stations completed. Finish all 3 to unlock Practice!`}
              </p>
            </div>
          </div>

          <button
            className="btn btn-primary"
            onClick={onNext}
            disabled={!allDone}
            style={{ minWidth: 210, opacity: allDone ? 1 : 0.5, cursor: allDone ? 'pointer' : 'not-allowed' }}
          >
            {!allDone && <Lock size={16} />}
            <span>{allDone ? 'Enter Practice Phase' : 'Complete Stations to Unlock'}</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

