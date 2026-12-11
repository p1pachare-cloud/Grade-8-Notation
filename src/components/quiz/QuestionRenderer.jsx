import React, { useState, useEffect } from 'react';
import { Volume2, ArrowUp, ArrowDown, Check } from 'lucide-react';
import HintOverlay from './HintOverlay';
import NumberPad from '../shared/NumberPad';
import NotationPad from '../shared/NotationPad';
import { narrate } from '../../utils/audio';
import { getQuestionNarration } from '../../utils/narration';

export default function QuestionRenderer({
  question,
  notationFormat = 'sci',
  onSelectAnswer,
  attemptCount,
  customFeedback = '',
  audioEnabled = true,
}) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [tfChoice, setTfChoice] = useState(null); // null | true | false
  const [orderList, setOrderList] = useState([]);

  useEffect(() => {
    setSelectedOption(null);
    setTfChoice(null);
    setOrderList(question?.items ? [...question.items] : []);
  }, [question?.id]);

  if (!question) return null;

  const handleListen = () => {
    narrate(getQuestionNarration(question), audioEnabled || true);
  };

  const moveOrder = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= orderList.length) return;
    const copy = [...orderList];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setOrderList(copy);
  };

  return (
    <div className="question-renderer-card glass-card">
      <div className="question-top-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="question-type-badge">
          <span>{question.type?.toUpperCase().replace(/_/g, ' ')}</span>
        </div>

        <button
          className="listen-btn"
          onClick={handleListen}
          title="Listen to question narration"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 999,
            padding: '4px 12px',
            color: '#ffd54f',
            cursor: 'pointer',
            fontSize: '0.85rem',
            fontWeight: 700,
          }}
        >
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      <h3 className="question-text-title">{question.questionText}</h3>

      {question.inputMode === 'number_pad' && (
        <NumberPad onSubmit={(val) => onSelectAnswer(val)} />
      )}

      {question.inputMode === 'notation_pad' && (
        <NotationPad format={notationFormat} onSubmit={(val) => onSelectAnswer(val)} />
      )}

      {question.inputMode === 'mcq' && (
        <div className="mcq-options-grid">
          {(question.options || []).map((option, idx) => {
            const isSelected = selectedOption === option;
            return (
              <button
                key={idx}
                className={`mcq-option-btn ${isSelected ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedOption(option);
                  onSelectAnswer(option);
                }}
              >
                <span className="option-letter">{String.fromCharCode(65 + idx)}.</span>
                <span className="option-text">{String(option)}</span>
              </button>
            );
          })}
        </div>
      )}

      {question.inputMode === 'true_false_fix' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center', width: '100%' }}>
          <div className="mcq-options-grid" style={{ width: '100%' }}>
            <button
              className={`mcq-option-btn ${tfChoice === true ? 'selected' : ''}`}
              onClick={() => {
                setTfChoice(true);
                onSelectAnswer({ isValid: true });
              }}
            >
              <span className="option-letter">✓</span>
              <span className="option-text">Yes, valid scientific notation</span>
            </button>
            <button
              className={`mcq-option-btn ${tfChoice === false ? 'selected' : ''}`}
              onClick={() => setTfChoice(false)}
            >
              <span className="option-letter">✕</span>
              <span className="option-text">No, needs fixing</span>
            </button>
          </div>

          {tfChoice === false && (
            <NotationPad
              format={notationFormat}
              submitLabel="Submit Fixed Form"
              onSubmit={(fix) => onSelectAnswer({ isValid: false, fix })}
            />
          )}
        </div>
      )}

      {question.inputMode === 'order' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 480, margin: '0 auto' }}>
          {orderList.map((item, idx) => (
            <div
              key={item.id}
              className="glass-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 16px',
                borderRadius: 14,
              }}
            >
              <span style={{ fontWeight: 800, color: '#00e5ff', fontSize: '1.1rem' }}>
                {idx + 1}. {item.label}
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: '6px 10px' }}
                  disabled={idx === 0}
                  onClick={() => moveOrder(idx, -1)}
                  aria-label="Move up"
                >
                  <ArrowUp size={16} />
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: '6px 10px' }}
                  disabled={idx === orderList.length - 1}
                  onClick={() => moveOrder(idx, 1)}
                  aria-label="Move down"
                >
                  <ArrowDown size={16} />
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: 8, alignSelf: 'center' }}
            onClick={() => onSelectAnswer(orderList.map((x) => x.id))}
          >
            <Check size={18} />
            <span>Submit Order</span>
          </button>
        </div>
      )}

      <HintOverlay
        hint1={question.hint1}
        hint2={question.hint2}
        explanation={question.explanation}
        attemptCount={attemptCount}
        customFeedback={customFeedback}
      />
    </div>
  );
}

