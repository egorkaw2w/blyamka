'use client';

import React from 'react';
import type { SiteModule } from '../lib/types';
import {
  calcTotalPrice,
  estimateTimeline,
  formatPrice,
  MODULE_PRICES,
  SOLUTION_BASE_PRICES,
} from '../lib/pricing';
import { SOLUTIONS_DETAIL } from '../lib/resultLogic';
import { resolveModuleDeps } from '../lib/modulesData';

interface ProjectPassportProps {
  solutionName: string | null;
  manualModules: SiteModule[];
  autoModules: SiteModule[];
  onClose: () => void;
}

/** Dev phases with rough weight per module count */
const DEV_PHASES = [
  { icon: '🔍', label: 'Discovery & ТЗ' },
  { icon: '🎨', label: 'Дизайн' },
  { icon: '⚙️', label: 'Backend' },
  { icon: '💻', label: 'Frontend' },
  { icon: '🔗', label: 'Интеграции' },
  { icon: '🧪', label: 'Тестирование' },
  { icon: '🚀', label: 'Запуск' },
];

export default function ProjectPassport({
  solutionName,
  manualModules,
  autoModules,
  onClose,
}: ProjectPassportProps) {
  const allIds = [...manualModules, ...autoModules].map((m) => m.id);
  const manualIds = manualModules.map((m) => m.id);
  const basePrice = solutionName ? (SOLUTION_BASE_PRICES[solutionName] ?? 0) : 0;
  const total = calcTotalPrice(solutionName, allIds);
  const timeline = estimateTimeline(solutionName, allIds);
  const detail = solutionName ? SOLUTIONS_DETAIL[solutionName] : null;

  // Compute requiredBy for dependency chain display
  const { requiredBy } = resolveModuleDeps(manualIds, null);

  const modulesPrice = allIds.reduce((s, id) => s + (MODULE_PRICES[id] ?? 0), 0);
  const complexity = allIds.length >= 8 ? 'Высокая' : allIds.length >= 4 ? 'Средняя' : 'Низкая';
  const complexityColor = allIds.length >= 8 ? '#ff6b6b' : allIds.length >= 4 ? '#ffd93d' : '#6bff9e';

  return (
    <div
      className="passport-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="passport-card">

        {/* ── Header ──────────────────────────────────────── */}
        <div className="passport-header">
          <div>
            <div className="passport-title">✦ ПАСПОРТ ПРОЕКТА</div>
            {solutionName && (
              <div className="passport-solution-name">{solutionName}</div>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              className="passport-complexity-badge"
              style={{ color: complexityColor, borderColor: complexityColor + '55', background: complexityColor + '11' }}
            >
              {complexity} сложность
            </span>
            <button
              className="btn-action"
              onClick={() => window.print()}
              style={{ fontSize: '12px', padding: '6px 12px' }}
              title="Скачать PDF"
            >
              🖨️ PDF
            </button>
            <button className="modal-close" onClick={onClose}>✕</button>
          </div>
        </div>

        {/* ── Body ────────────────────────────────────────── */}
        <div className="passport-body">

          {/* ── Базовая платформа ───────────────────────── */}
          <div className="passport-section">
            <div className="passport-section-label">Базовая платформа</div>
            <div className="passport-row">
              <div className="passport-row-name">
                <span>🏗️</span>
                <span>{solutionName ?? 'Не выбрано'}</span>
              </div>
              <div className="passport-row-price">{formatPrice(basePrice)}</div>
            </div>
            {detail && (
              <div className="passport-bestfor">
                <span className="passport-bestfor-icon">🎯</span>
                {detail.bestFor}
              </div>
            )}
          </div>

          {/* ── Что входит в базу ───────────────────────── */}
          {detail && detail.features.length > 0 && (
            <div className="passport-section">
              <div className="passport-section-label">Что входит в базу</div>
              <div className="passport-features-list">
                {detail.features.map((f, i) => (
                  <div key={i} className="passport-feature-row">
                    <span className="passport-feature-check">✓</span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Выбранные модули ───────────────────────── */}
          {manualModules.length > 0 && (
            <div className="passport-section">
              <div className="passport-section-label">Выбранные модули</div>
              {manualModules.map((mod) => (
                <div key={mod.id} className="passport-row">
                  <div className="passport-row-name">
                    <span>{mod.icon}</span>
                    <div>
                      <span>{mod.name}</span>
                      <span className="passport-row-desc">{mod.desc}</span>
                    </div>
                  </div>
                  <div className="passport-row-price">+{formatPrice(MODULE_PRICES[mod.id] ?? 0)}</div>
                </div>
              ))}
            </div>
          )}

          {/* ── Добавлены автоматически ─────────────────── */}
          {autoModules.length > 0 && (
            <div className="passport-section">
              <div className="passport-section-label">Добавлены автоматически 🔗</div>
              {autoModules.map((mod) => {
                const trigger = requiredBy.get(mod.id);
                return (
                  <div key={mod.id} className="passport-row auto-dep">
                    <div className="passport-row-name">
                      <span>{mod.icon}</span>
                      <div>
                        <span>{mod.name}</span>
                        {trigger && (
                          <span className="passport-row-dep">требует «{trigger}»</span>
                        )}
                      </div>
                    </div>
                    <div className="passport-row-price">+{formatPrice(MODULE_PRICES[mod.id] ?? 0)}</div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ── Этапы разработки ───────────────────────── */}
          <div className="passport-section">
            <div className="passport-section-label">Этапы разработки</div>
            <div className="passport-phases">
              {DEV_PHASES.map((phase, i) => (
                <React.Fragment key={i}>
                  <div className="passport-phase">
                    <div className="passport-phase-dot">{phase.icon}</div>
                    <div className="passport-phase-label">{phase.label}</div>
                  </div>
                  {i < DEV_PHASES.length - 1 && (
                    <div className="passport-phase-connector" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* ── Итого ──────────────────────────────────── */}
          <div className="passport-total-section">
            <div>
              <div className="passport-total-label">Итоговая оценка</div>
              {modulesPrice > 0 && (
                <div className="passport-total-breakdown">
                  База {formatPrice(basePrice)} + модули {formatPrice(modulesPrice)}
                </div>
              )}
              <div className="passport-timeline">⏱ Срок разработки: {timeline}</div>
            </div>
            <div className="passport-total-price">от {formatPrice(total)}</div>
          </div>

        </div>{/* end passport-body */}
      </div>
    </div>
  );
}
