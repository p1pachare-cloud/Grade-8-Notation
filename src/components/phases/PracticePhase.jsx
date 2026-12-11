import React, { useState, useEffect } from 'react';
import { Flame, Zap, Star, Award, RotateCcw } from 'lucide-react';
import WorldMap from '../quiz/WorldMap';
import QuestionRenderer from '../quiz/QuestionRenderer';
import FeedbackOverlay from '../shared/FeedbackOverlay';
import { WORLDS } from '../../data/worlds';
import { BADGES } from '../../utils/badgeEngine';
import { calcTotalStars } from '../../utils/scoring';
import { checkAnswer } from '../../utils/answerCheck';
import { calcXP } from '../../utils/scoring';
import { narrate, getAudioUrl, playChime, playBuzz } from '../../utils/audio';
import { getFeedbackNarration } from '../../utils/narration';

export default function PracticePhase({
  onNext,
  audioEnabled,
  notationFormat,
  onToggleFormat,
  state,
  dispatch,
}) {
  const {
    currentWorld,
    worldQuestions,
    worldScores,
    xp,
    streak,
    badges,
  } = state;

  const [questionIdx, setQuestionIdx] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);
  const [customFeedback, setCustomFeedback] = useState('');
  const [worldCorrectCount, setWorldCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState(null);

  // Lazily generate current world if null
  useEffect(() => {
    if (!worldQuestions[currentWorld]) {
      dispatch({ type: 'OPEN_WORLD', payload: currentWorld });
    }
  }, [currentWorld, worldQuestions, dispatch]);

  const questions = worldQuestions[currentWorld] || [];
  const currentQuestion = questions[questionIdx];
  const worldMeta = WORLDS[currentWorld] || WORLDS[0];
  const totalStars = calcTotalStars(worldScores);

  // Prefetch next question's audio
  useEffect(() => {
    const nextQ = questions[questionIdx + 1];
    if (audioEnabled && nextQ?.spokenText) {
      getAudioUrl(nextQ.spokenText, 'question').catch(() => {});
    }
  }, [questionIdx, questions, audioEnabled]);

  const handleSelectAnswer = (input) => {
    if (!currentQuestion) return;
    const res = checkAnswer(currentQuestion, input);

    if (res.isCorrect) {
      playChime();
      const hintUsed = attemptCount > 0;
      const xpEarned = calcXP(attemptCount + 1, hintUsed, streak);
      const nextWorldCorrect = worldCorrectCount + 1;
      setWorldCorrectCount(nextWorldCorrect);
      setCustomFeedback('');

      dispatch({
        type: 'ANSWER_QUESTION',
        payload: {
          question: currentQuestion,
          isCorrect: true,
          attempt: attemptCount + 1,
          hintUsed,
        },
      });

      narrate(getFeedbackNarration(true), audioEnabled);
      setFeedback({
        isCorrect: true,
        xpEarned,
        explanation: currentQuestion.explanation,
      });
    } else {
      playBuzz();
      setCustomFeedback(res.feedback || '');
      const nextAttempt = attemptCount + 1;
      setAttemptCount(nextAttempt);

      dispatch({
        type: 'ANSWER_QUESTION',
        payload: {
          question: currentQuestion,
          isCorrect: false,
          attempt: nextAttempt,
          hintUsed: false,
        },
      });

      narrate(getFeedbackNarration(false, nextAttempt - 1), audioEnabled);
      if (nextAttempt >= 3) {
        setFeedback({
          isCorrect: false,
          xpEarned: 0,
          explanation: currentQuestion.explanation,
        });
      }
    }
  };

  const handleContinueFeedback = () => {
    setFeedback(null);
    setAttemptCount(0);
    setCustomFeedback('');

    if (questionIdx < questions.length - 1) {
      setQuestionIdx((i) => i + 1);
    } else {
      dispatch({
        type: 'FINISH_WORLD',
        payload: { worldIdx: currentWorld, score: worldCorrectCount },
      });
      if (currentWorld < 9 && worldCorrectCount >= 6) {
        dispatch({ type: 'OPEN_WORLD', payload: currentWorld + 1 });
        setQuestionIdx(0);
        setWorldCorrectCount(0);
      } else if (currentWorld === 9 && worldCorrectCount >= 6) {
        onNext();
      } else {
        setQuestionIdx(0);
        setWorldCorrectCount(0);
      }
    }
  };

  const handleRetryWorld = () => {
    dispatch({ type: 'RETRY_WORLD', payload: currentWorld });
    setQuestionIdx(0);
    setAttemptCount(0);
    setWorldCorrectCount(0);
    setCustomFeedback('');
  };

  return (
    <div className="phase-container practice-phase">
      <div className="glass-card phase-card">
        {/* Header Stats Bar */}
        <div className="play-stats-bar">
          <div className="stat-pill xp-pill">
            <Zap size={18} />
            <span>{xp} XP</span>
          </div>

          <div className="stat-pill streak-pill">
            <Flame size={18} className="flame-icon" />
            <span>{streak} Streak</span>
          </div>

          <div className="stat-pill" style={{ color: '#ffd54f' }}>
            <Star size={18} className="star-filled" />
            <span>{totalStars} / 30 Stars</span>
          </div>

          <div className="stat-pill" style={{ color: '#c4b5fd' }}>
            <Award size={18} />
            <span>{badges.length}/{BADGES.length} Badges</span>
          </div>

          <button
            type="button"
            className="format-toggle-pill"
            onClick={onToggleFormat}
            title="Toggle between Scientific Notation (×10ⁿ) and Calculator E-notation"
          >
            <span>Format: {notationFormat === 'sci' ? '×10ⁿ (SCI)' : 'E-Notation'}</span>
          </button>

          <div style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--text-muted)' }}>
            Q{questionIdx + 1} of 10 ({worldMeta.name})
          </div>
        </div>

        {/* 10 World Map Selector */}
        <WorldMap
          worldScores={worldScores}
          currentWorld={currentWorld}
          onSelectWorld={(w) => {
            dispatch({ type: 'OPEN_WORLD', payload: w });
            setQuestionIdx(0);
            setAttemptCount(0);
            setWorldCorrectCount(0);
            setCustomFeedback('');
          }}
        />

        {/* Current Question */}
        {currentQuestion ? (
          <QuestionRenderer
            question={currentQuestion}
            notationFormat={notationFormat}
            onSelectAnswer={handleSelectAnswer}
            attemptCount={attemptCount}
            customFeedback={customFeedback}
            audioEnabled={audioEnabled}
          />
        ) : (
          <div style={{ padding: 40, textAlign: 'center', color: '#00e5ff' }}>
            Generating fresh random cosmic challenges...
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, flexWrap: 'wrap', gap: 10 }}>
          <button className="btn btn-secondary" onClick={handleRetryWorld} style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
            <RotateCcw size={15} />
            <span>New Random Set for World {currentWorld + 1}</span>
          </button>

          <button className="btn btn-secondary" onClick={onNext} style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
            <span>Go to Reflect &amp; Badges →</span>
          </button>
        </div>

        <FeedbackOverlay feedback={feedback} onContinue={handleContinueFeedback} />
      </div>
    </div>
  );
}

