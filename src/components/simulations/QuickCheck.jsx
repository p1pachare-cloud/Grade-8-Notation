import React, { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import QuestionRenderer from '../quiz/QuestionRenderer';
import { checkAnswer } from '../../utils/answerCheck';
import { playChime, playBuzz } from '../../utils/audio';

export default function QuickCheck({
  buildQuestions,
  notationFormat = 'sci',
  audioEnabled = true,
  onPass,
}) {
  const [questions, setQuestions] = useState(() => buildQuestions());
  const [idx, setIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);
  const [customFeedback, setCustomFeedback] = useState('');
  const [finished, setFinished] = useState(false);

  const current = questions[idx];

  const handleAnswer = (input) => {
    if (!current) return;
    const res = checkAnswer(current, input);
    if (res.isCorrect) {
      playChime();
      setCustomFeedback('');
      setCorrectCount((c) => c + 1);
      if (idx + 1 < questions.length) {
        setIdx((i) => i + 1);
        setAttemptCount(0);
      } else {
        setFinished(true);
      }
    } else {
      playBuzz();
      setCustomFeedback(res.feedback || '');
      const nextAttempt = attemptCount + 1;
      setAttemptCount(nextAttempt);
      if (nextAttempt >= 2) {
        if (idx + 1 < questions.length) {
          setIdx((i) => i + 1);
          setAttemptCount(0);
          setCustomFeedback('');
        } else {
          setFinished(true);
        }
      }
    }
  };

  const handleRetry = () => {
    setQuestions(buildQuestions());
    setIdx(0);
    setCorrectCount(0);
    setAttemptCount(0);
    setCustomFeedback('');
    setFinished(false);
  };

  if (finished) {
    const passed = correctCount >= 2;
    return (
      <div className="glass-card" style={{ padding: 28, textAlign: 'center', maxWidth: 620, margin: '0 auto' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: passed ? '#81c784' : '#ffd54f' }}>
          {passed ? 'Quick Check Passed! 🎉' : 'Almost There — Try a Fresh Set!'}
        </h3>
        <p style={{ margin: '12px 0 20px', color: 'var(--text-secondary)' }}>
          You scored <strong>{correctCount} / {questions.length}</strong> (need 2 / 3 to complete this station).
        </p>
        {passed ? (
          <button className="btn btn-primary" onClick={onPass}>
            <CheckCircle2 size={18} />
            <span>Complete Station</span>
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={handleRetry}>
            <RotateCcw size={18} />
            <span>Try 3 Fresh Questions</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ textAlign: 'center', fontWeight: 800, color: '#00e5ff' }}>
        Quick Check · Question {idx + 1} of {questions.length} · Score: {correctCount}
      </div>
      <QuestionRenderer
        question={current}
        notationFormat={notationFormat}
        onSelectAnswer={handleAnswer}
        attemptCount={attemptCount}
        customFeedback={customFeedback}
        audioEnabled={audioEnabled}
      />
    </div>
  );
}

