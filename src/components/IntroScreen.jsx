import React from 'react';

const PHASE_CARDS = [
  {
    id: 'wonder',
    emoji: '🔭',
    title: 'Wonder',
    subtitle: 'Zeros Overflowing!',
  },
  {
    id: 'story',
    emoji: '📖',
    title: 'Story',
    subtitle: 'Atoms to Galaxies',
  },
  {
    id: 'simulate',
    emoji: '🧪',
    title: 'Simulate',
    subtitle: '3 Notation Stations',
  },
  {
    id: 'practice',
    emoji: '🎮',
    title: 'Practice',
    subtitle: '100 Random Challenges',
  },
  {
    id: 'reflect',
    emoji: '📓',
    title: 'Reflect',
    subtitle: 'Badges & Scale Journal',
  },
];

export default function IntroScreen({ onStart, onSelectPhase, simulateComplete = false }) {
  return (
    <div className="intro-screen-layout">
      {/* Top Grade Pill */}
      <div className="grade-badge-pill">
        <span>✨ Grade 8 Math • Powers &amp; Scientific Notation</span>
      </div>

      {/* Main Title & Subtitle */}
      <h1 className="hero-main-title">Cosmic Scale Explorers — Notation</h1>
      <h2 className="hero-subtitle">Exponents, Powers of Ten &amp; Scientific Notation!</h2>

      {/* Intro Description Box */}
      <div className="hero-description-box">
        <p>
          Hey Explorer! Ready to shrink to a hydrogen atom and zoom out to a galaxy? 🚀 Join the Global Science Squad to master index notation, negative exponents, and scientific notation (standard form) without miscounting a single zero!
        </p>
      </div>

      {/* 5 Phase Cards Row */}
      <div className="phase-cards-row">
        {PHASE_CARDS.map((card) => {
          const isLocked = card.id === 'practice' && !simulateComplete;
          return (
            <div
              key={card.id}
              className="home-phase-card"
              style={{
                opacity: isLocked ? 0.6 : 1,
                cursor: isLocked ? 'not-allowed' : 'pointer',
              }}
              title={isLocked ? 'Complete all 3 Simulate stations to unlock Practice' : `Go to ${card.title}`}
              onClick={() => {
                if (isLocked) return;
                onSelectPhase ? onSelectPhase(card.id) : onStart();
              }}
            >
              <div className="phase-card-emoji">{isLocked ? '🔒' : card.emoji}</div>
              <h3 className="phase-card-title">{card.title}</h3>
              <span className="phase-card-subtitle">{card.subtitle}</span>
            </div>
          );
        })}
      </div>

      {/* Main CTA Button */}
      <button className="btn-begin-journey" onClick={onStart}>
        <span className="rocket-icon">🚀</span>
        <span>Start Journey!</span>
      </button>

      {/* Bottom Feature Tags */}
      <div className="bottom-feature-tags">
        <div className="feature-tag-pill">
          <span>🎯 100 Random Questions</span>
        </div>
        <div className="feature-tag-pill">
          <span>🧪 3 CPA Simulation Stations</span>
        </div>
        <div className="feature-tag-pill">
          <span>🏆 8 Badges &amp; XP Streak</span>
        </div>
      </div>
    </div>
  );
}

