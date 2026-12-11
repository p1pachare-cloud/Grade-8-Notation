import React, { useReducer, useEffect, useCallback } from 'react';
import { Home, Volume2, VolumeX, Award } from 'lucide-react';
import FloatingNumbers from './components/FloatingNumbers';
import JourneyBar from './components/JourneyBar';
import IntroScreen from './components/IntroScreen';
import WonderPhase from './components/phases/WonderPhase';
import StoryPhase from './components/phases/StoryPhase';
import SimulatePhase from './components/phases/SimulatePhase';
import PracticePhase from './components/phases/PracticePhase';
import ReflectPhase from './components/phases/ReflectPhase';
import { WORLDS } from './data/worlds';
import { generateWorld, collectSignatures } from './utils/questionGenerator';
import { newSessionSeed, deriveSeed } from './utils/rng';
import { calcXP } from './utils/scoring';
import { checkNewBadges, BADGES } from './utils/badgeEngine';
import { stopNarration, unlockAudio } from './utils/audio';

const STORAGE_KEY = 'intellia_notation_session';
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

const initialState = {
  phase: 'intro',
  phaseComplete: {
    wonder: false,
    story: false,
    simulate: false,
    practice: false,
    reflect: false,
  },
  simStations: [
    { learnSeen: false, exploreDone: false, checkPassed: false },
    { learnSeen: false, exploreDone: false, checkPassed: false },
    { learnSeen: false, exploreDone: false, checkPassed: false },
  ],
  sessionSeed: newSessionSeed(),
  worldAttempt: Array(10).fill(0),
  currentWorld: 0,
  worldQuestions: Array(10).fill(null),
  worldScores: Array(10).fill(null),
  xp: 0,
  streak: 0,
  maxStreak: 0,
  badges: [],
  negativeExpCorrect: 0,
  unlockedBadgeToast: null,
  audioEnabled: true,
  notationFormat: 'sci',
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD_SAVED_STATE':
      return { ...state, ...action.payload, unlockedBadgeToast: null };

    case 'SET_PHASE': {
      const target = action.payload;
      if (target === 'practice' && !state.phaseComplete.simulate) {
        return state;
      }
      return { ...state, phase: target };
    }

    case 'COMPLETE_PHASE': {
      const { current, next } = action.payload;
      const phaseComplete = { ...state.phaseComplete, [current]: true };
      const nextState = { ...state, phaseComplete, phase: next };
      const newly = checkNewBadges(nextState);
      return newly.length
        ? {
            ...nextState,
            badges: [...nextState.badges, ...newly],
            unlockedBadgeToast: newly[0],
          }
        : nextState;
    }

    case 'STATION_LEARN_SEEN': {
      const simStations = state.simStations.map((s, i) =>
        i === action.payload ? { ...s, learnSeen: true } : s
      );
      return { ...state, simStations };
    }

    case 'STATION_EXPLORE_DONE': {
      const simStations = state.simStations.map((s, i) =>
        i === action.payload ? { ...s, exploreDone: true } : s
      );
      return { ...state, simStations };
    }

    case 'STATION_CHECK_PASSED': {
      const simStations = state.simStations.map((s, i) =>
        i === action.payload ? { ...s, checkPassed: true } : s
      );
      const allDone = simStations.every((s) => s.checkPassed);
      const phaseComplete = allDone
        ? { ...state.phaseComplete, simulate: true }
        : state.phaseComplete;
      const nextState = { ...state, simStations, phaseComplete };
      const newly = checkNewBadges(nextState);
      return newly.length
        ? {
            ...nextState,
            badges: [...nextState.badges, ...newly],
            unlockedBadgeToast: newly[0],
          }
        : nextState;
    }

    case 'OPEN_WORLD': {
      const w = action.payload;
      if (state.worldQuestions[w]) return { ...state, currentWorld: w };
      const seed = deriveSeed(state.sessionSeed, w, state.worldAttempt[w]);
      const used = collectSignatures(state.worldQuestions);
      const questions = generateWorld(WORLDS[w], seed, used);
      const worldQuestions = [...state.worldQuestions];
      worldQuestions[w] = questions;
      return { ...state, currentWorld: w, worldQuestions };
    }

    case 'RETRY_WORLD': {
      const w = action.payload;
      const worldAttempt = [...state.worldAttempt];
      worldAttempt[w] = (worldAttempt[w] || 0) + 1;
      const seed = deriveSeed(state.sessionSeed, w, worldAttempt[w]);
      const used = collectSignatures(state.worldQuestions);
      const questions = generateWorld(WORLDS[w], seed, used);
      const worldQuestions = [...state.worldQuestions];
      worldQuestions[w] = questions;
      return { ...state, worldAttempt, worldQuestions, currentWorld: w };
    }

    case 'ANSWER_QUESTION': {
      const { question, isCorrect, attempt, hintUsed } = action.payload;
      if (!isCorrect) return { ...state, streak: 0 };
      const xpEarned = calcXP(attempt, hintUsed, state.streak);
      const nextStreak = state.streak + 1;
      const nextState = {
        ...state,
        xp: state.xp + xpEarned,
        streak: nextStreak,
        maxStreak: Math.max(state.maxStreak, nextStreak),
        negativeExpCorrect:
          state.negativeExpCorrect + (question.tags?.includes('negative_exp') ? 1 : 0),
      };
      const newly = checkNewBadges(nextState);
      return newly.length
        ? {
            ...nextState,
            badges: [...nextState.badges, ...newly],
            unlockedBadgeToast: newly[0],
          }
        : nextState;
    }

    case 'FINISH_WORLD': {
      const { worldIdx, score } = action.payload;
      const worldScores = [...state.worldScores];
      worldScores[worldIdx] = Math.max(worldScores[worldIdx] ?? 0, score);
      const nextState = { ...state, worldScores };
      const newly = checkNewBadges(nextState);
      return newly.length
        ? {
            ...nextState,
            badges: [...nextState.badges, ...newly],
            unlockedBadgeToast: newly[0],
          }
        : nextState;
    }

    case 'TOGGLE_AUDIO':
      if (state.audioEnabled) stopNarration();
      return { ...state, audioEnabled: !state.audioEnabled };

    case 'TOGGLE_NOTATION_FORMAT':
      return { ...state, notationFormat: state.notationFormat === 'sci' ? 'e' : 'sci' };

    case 'CLEAR_BADGE_TOAST':
      return { ...state, unlockedBadgeToast: null };

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    stopNarration();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.savedAt && Date.now() - parsed.savedAt < SESSION_TTL_MS) {
          dispatch({ type: 'LOAD_SAVED_STATE', payload: parsed });
        }
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...state, savedAt: Date.now() })
      );
    } catch {}
  }, [state]);

  useEffect(() => {
    if (!state.unlockedBadgeToast) return;
    const t = setTimeout(() => dispatch({ type: 'CLEAR_BADGE_TOAST' }), 4000);
    return () => clearTimeout(t);
  }, [state.unlockedBadgeToast]);

  const goHome = useCallback(() => {
    stopNarration();
    dispatch({ type: 'SET_PHASE', payload: 'intro' });
  }, []);

  const toastBadge = BADGES.find((b) => b.id === state.unlockedBadgeToast);

  return (
    <div className="app-container">
      <FloatingNumbers />

      {state.phase !== 'intro' && (
        <button className="home-btn" onClick={goHome} title="Return to Intro">
          <Home size={18} />
          <span>Home</span>
        </button>
      )}

      {state.phase === 'intro' && (
        <button
          className="audio-toggle-btn"
          onClick={() => {
            unlockAudio();
            dispatch({ type: 'TOGGLE_AUDIO' });
          }}
          title={state.audioEnabled ? 'Mute Voice Audio' : 'Enable Voice Audio'}
          aria-label={state.audioEnabled ? 'Mute Voice Audio' : 'Enable Voice Audio'}
        >
          {state.audioEnabled ? <Volume2 size={22} color="#ffd54f" /> : <VolumeX size={22} color="#ff6b6b" />}
        </button>
      )}

      <JourneyBar
        currentPhase={state.phase}
        completedPhases={state.phaseComplete}
        audioEnabled={state.audioEnabled}
        onToggleAudio={() => {
          unlockAudio();
          dispatch({ type: 'TOGGLE_AUDIO' });
        }}
        onSelectPhase={(target) => {
          unlockAudio();
          stopNarration();
          dispatch({ type: 'SET_PHASE', payload: target });
        }}
      />

      <main className="main-stage">
        {state.phase === 'intro' && (
          <IntroScreen
            simulateComplete={state.phaseComplete.simulate}
            onStart={() => {
              unlockAudio();
              dispatch({ type: 'SET_PHASE', payload: 'wonder' });
            }}
            onSelectPhase={(target) => {
              unlockAudio();
              stopNarration();
              dispatch({ type: 'SET_PHASE', payload: target });
            }}
          />
        )}

        {state.phase === 'wonder' && (
          <WonderPhase
            audioEnabled={state.audioEnabled}
            onNext={() => {
              stopNarration();
              dispatch({ type: 'COMPLETE_PHASE', payload: { current: 'wonder', next: 'story' } });
            }}
          />
        )}

        {state.phase === 'story' && (
          <StoryPhase
            audioEnabled={state.audioEnabled}
            onNext={() => {
              stopNarration();
              dispatch({ type: 'COMPLETE_PHASE', payload: { current: 'story', next: 'simulate' } });
            }}
          />
        )}

        {state.phase === 'simulate' && (
          <SimulatePhase
            audioEnabled={state.audioEnabled}
            notationFormat={state.notationFormat}
            sessionSeed={state.sessionSeed}
            simStations={state.simStations}
            dispatch={dispatch}
            onNext={() => {
              stopNarration();
              dispatch({ type: 'COMPLETE_PHASE', payload: { current: 'simulate', next: 'practice' } });
            }}
          />
        )}

        {state.phase === 'practice' && (
          <PracticePhase
            audioEnabled={state.audioEnabled}
            notationFormat={state.notationFormat}
            onToggleFormat={() => dispatch({ type: 'TOGGLE_NOTATION_FORMAT' })}
            state={state}
            dispatch={dispatch}
            onNext={() => {
              stopNarration();
              dispatch({ type: 'COMPLETE_PHASE', payload: { current: 'practice', next: 'reflect' } });
            }}
          />
        )}

        {state.phase === 'reflect' && (
          <ReflectPhase
            audioEnabled={state.audioEnabled}
            xp={state.xp}
            maxStreak={state.maxStreak}
            worldScores={state.worldScores}
            unlockedBadges={state.badges}
            onRestart={() => {
              stopNarration();
              dispatch({ type: 'SET_PHASE', payload: 'intro' });
            }}
          />
        )}
      </main>

      {toastBadge && (
        <div className="badge-toast-banner" role="status">
          <Award size={22} color="#ffd54f" />
          <div>
            <div style={{ fontSize: '0.78rem', color: '#00e5ff', fontWeight: 800 }}>
              BADGE UNLOCKED!
            </div>
            <div style={{ fontWeight: 800, color: '#ffd54f' }}>{toastBadge.label}</div>
          </div>
        </div>
      )}
    </div>
  );
}

