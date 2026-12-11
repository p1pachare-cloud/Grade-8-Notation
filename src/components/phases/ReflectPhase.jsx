import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, CheckCircle2, RotateCcw, Download } from 'lucide-react';
import Mascot from '../Mascot';
import { BADGES } from '../../utils/badgeEngine';
import { getExplorerTitle, calcTotalStars } from '../../utils/scoring';
import { REFLECT_PROMPT } from '../../data/storyContent';
import { getReflectNarration } from '../../utils/narration';
import { narrate, playChime } from '../../utils/audio';
import { notifyLessonComplete } from '../../utils/intelliaBridge';

export default function ReflectPhase({
  onRestart,
  audioEnabled,
  xp,
  maxStreak = 0,
  worldScores = [],
  unlockedBadges = [],
}) {
  const [reflectionText, setReflectionText] = useState('');
  const [saved, setSaved] = useState(false);
  const notifiedRef = useRef(false);

  const totalStars = calcTotalStars(worldScores);
  const totalCorrect = worldScores.reduce((sum, ws) => sum + (ws || 0), 0);
  const explorerTitle = getExplorerTitle(xp);

  useEffect(() => {
    narrate(getReflectNarration(), audioEnabled);
    if (!notifiedRef.current) {
      notifiedRef.current = true;
      notifyLessonComplete({ xp, totalStars, badges: unlockedBadges });
    }
  }, [audioEnabled, xp, totalStars, unlockedBadges]);

  const handleSaveJournal = () => {
    playChime();
    setSaved(true);
  };

  const handleExportPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 500;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 900, 500);
    grad.addColorStop(0, '#1b1547');
    grad.addColorStop(1, '#0a0a2e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 500);

    ctx.strokeStyle = '#ffd54f';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 860, 460);

    ctx.fillStyle = '#00e5ff';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('INTELLIA · GRADE 8 MATHEMATICS · NOTATION', 50, 70);

    ctx.fillStyle = '#ffd54f';
    ctx.font = 'bold 38px sans-serif';
    ctx.fillText(explorerTitle, 50, 125);

    ctx.fillStyle = '#ffffff';
    ctx.font = '24px sans-serif';
    ctx.fillText(`XP Earned: ${xp}   |   Stars: ${totalStars}/30   |   Best Streak: ${maxStreak}`, 50, 185);
    ctx.fillText(`Questions Correct: ${totalCorrect}/100   |   Badges: ${unlockedBadges.length}/${BADGES.length}`, 50, 225);

    if (reflectionText.trim()) {
      ctx.fillStyle = '#81c784';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('Scale Journal:', 50, 285);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '18px sans-serif';
      ctx.fillText(reflectionText.trim().slice(0, 85), 50, 320);
      if (reflectionText.trim().length > 85) {
        ctx.fillText(reflectionText.trim().slice(85, 170), 50, 350);
      }
    }

    const link = document.createElement('a');
    link.download = 'cosmic-scale-explorers-summary.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="phase-container reflect-phase">
      <div className="glass-card phase-card">
        <div className="phase-header">
          <div>
            <span className="phase-tag">PHASE 5 — REFLECT</span>
            <h2>Lesson Completion &amp; Scale Journal</h2>
          </div>
          <span style={{ color: '#ffd54f', fontWeight: 800 }}>
            Atoms-to-Galaxies Exhibit Complete! 🌌
          </span>
        </div>

        <div className="completion-certificate-card glass-card">
          <div className="cert-header">
            <Mascot mood="celebrating" size="large" />
            <div>
              <span className="phase-tag" style={{ background: 'rgba(255,193,7,0.2)', color: '#ffd54f' }}>
                {explorerTitle}
              </span>
              <h1 className="cert-title">Cosmic Scale Master!</h1>
              <p className="cert-subtitle">Exponents, Powers of Ten &amp; Scientific Notation — Grade 8</p>
            </div>
          </div>

          <div className="cert-stats-row">
            <div className="cert-stat-box">
              <span className="stat-value">{xp}</span>
              <span className="stat-label">Total XP Earned</span>
            </div>
            <div className="cert-stat-box">
              <span className="stat-value">{totalStars}/30</span>
              <span className="stat-label">Stars ({totalCorrect}/100 Qs)</span>
            </div>
            <div className="cert-stat-box">
              <span className="stat-value">{unlockedBadges.length}/{BADGES.length}</span>
              <span className="stat-label">Badges (Best Streak: {maxStreak})</span>
            </div>
          </div>

          <div className="badges-grid-container">
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd54f', fontSize: '1.3rem' }}>
              🏅 Cosmic Scale Badges
            </h3>
            <div className="badges-flex-row">
              {BADGES.map((badge) => {
                const isUnlocked = unlockedBadges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`badge-chip-card ${isUnlocked ? 'badge-unlocked' : 'badge-locked'}`}
                    title={badge.description}
                  >
                    <span>{badge.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="reflection-journal-box">
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd54f', fontSize: '1.25rem' }}>
              📓 Explorer’s Scale Journal
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              “{REFLECT_PROMPT}”
            </p>
            <textarea
              className="journal-textarea"
              rows="4"
              placeholder="e.g. A proton is about 1.7 × 10⁻¹⁵ m and the observable universe is 8.8 × 10²⁶ m..."
              value={reflectionText}
              onChange={(e) => setReflectionText(e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
              <button className="btn btn-secondary" onClick={handleExportPng}>
                <Download size={16} />
                <span>Export Summary (PNG)</span>
              </button>
              <button
                className="btn btn-primary"
                onClick={handleSaveJournal}
                disabled={!reflectionText.trim() || saved}
              >
                {saved ? <CheckCircle2 size={16} /> : <Sparkles size={16} />}
                <span>{saved ? 'Journal Saved! ✓' : 'Save to Journal'}</span>
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 16 }}>
            <button className="btn btn-secondary" onClick={onRestart}>
              <RotateCcw size={16} />
              <span>Restart Cosmic Scale Explorers</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

