import React from 'react';
import { Star, Lock, MapPin } from 'lucide-react';
import { WORLDS } from '../../data/worlds';
import { starsFor, isWorldUnlocked } from '../../utils/scoring';

export default function WorldMap({ worldScores = [], currentWorld = 0, onSelectWorld }) {
  return (
    <div className="world-map-wrapper">
      <div className="world-map-header">
        <MapPin size={20} color="#00e5ff" />
        <h3>Global Science Challenge Map (10 Worlds)</h3>
      </div>

      <div className="world-scroll-container">
        {WORLDS.map((world, idx) => {
          const score = worldScores[idx];
          const stars = score !== null ? starsFor(score) : 0;
          const isUnlocked = isWorldUnlocked(worldScores, idx);
          const isActive = idx === currentWorld;

          return (
            <div
              key={world.id}
              className={`world-card-chip ${isActive ? 'active-world' : ''} ${isUnlocked ? 'unlocked' : 'locked'}`}
              onClick={() => isUnlocked && onSelectWorld(idx)}
              title={
                isUnlocked
                  ? `World ${idx + 1}: ${world.name}`
                  : 'Pass previous world with ≥6/10 to unlock'
              }
            >
              <div className="world-num-badge">
                World {idx + 1} {world.flag}
              </div>

              <div className="world-landmark-title">{world.name}</div>
              <div className="world-country-name">
                {world.city}, {world.country}
              </div>

              {isUnlocked ? (
                <div className="world-stars-row">
                  {Array.from({ length: 3 }).map((_, s) => (
                    <Star
                      key={s}
                      size={14}
                      className={s < stars ? 'star-filled' : 'star-empty'}
                    />
                  ))}
                  {score !== null && (
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, marginLeft: 4, color: '#ffd54f' }}>
                      {score}/10
                    </span>
                  )}
                </div>
              ) : (
                <div className="world-lock-icon" style={{ marginTop: 4 }}>
                  <Lock size={15} color="rgba(255,255,255,0.4)" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

