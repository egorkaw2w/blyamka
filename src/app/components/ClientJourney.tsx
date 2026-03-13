'use client';

import React from 'react';
import { getClientJourneys } from '../lib/journeyData';

interface ClientJourneyProps {
  solutionName: string | null;
  moduleIds: string[];
  onClose: () => void;
}

export default function ClientJourney({
  solutionName,
  moduleIds,
  onClose,
}: ClientJourneyProps) {
  const paths = getClientJourneys(solutionName, moduleIds);

  return (
    <div
      className="journey-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="journey-card">

        {/* ── Header ──────────────────────────────────────── */}
        <div className="journey-header">
          <div>
            <div className="journey-title">🗺️ КЛИЕНТСКИЙ ПУТЬ</div>
            <div className="journey-subtitle">
              Сценарии взаимодействия пользователя с сайтом
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* ── Journey paths ───────────────────────────────── */}
        <div className="journey-body">
          {paths.map((path, pi) => (
            <div key={pi} className="journey-path-card" style={{ borderLeftColor: path.color }}>

              {/* Path label */}
              <div className="journey-path-header" style={{ color: path.color }}>
                <span>{path.label}</span>
                <span className="journey-path-count">{path.nodes.length} шагов</span>
              </div>

              {/* Steps stepper */}
              <div className="journey-steps">
                {path.nodes.map((node, ni) => (
                  <React.Fragment key={`${node.id}-${ni}`}>
                    <div className="journey-step">
                      <div
                        className="journey-step-dot"
                        style={{
                          borderColor: path.color,
                          background: ni === 0 || ni === path.nodes.length - 1
                            ? path.color + '22'
                            : 'var(--surface)',
                          boxShadow: ni === 0
                            ? `0 0 10px ${path.color}55`
                            : undefined,
                        }}
                      >
                        <span className="journey-step-icon">{node.icon}</span>
                      </div>
                      <div className="journey-step-num" style={{ color: path.color + '99' }}>
                        {ni + 1}
                      </div>
                      <div className="journey-step-label">{node.label}</div>
                    </div>
                    {ni < path.nodes.length - 1 && (
                      <div
                        className="journey-connector"
                        style={{ background: `linear-gradient(90deg, ${path.color}88, ${path.color}33)` }}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
