'use client';

import { useState, useEffect, useRef } from 'react';
import { MODULES, MODULE_CATEGORIES, MODULES_BY_SITE_TYPE, resolveModuleDeps } from '../lib/modulesData';
import { calcTotalPrice, formatPrice } from '../lib/pricing';

interface ModulesScreenProps {
  selectedSolution: string | null;
  /** IDs that the user manually selected (without auto-deps). */
  selectedModules: string[];
  onToggle: (id: string) => void;
  onNext: () => void;
  onSkipModules?: () => void;
  onBack?: () => void;
}

function useAnimatedPrice(target: number) {
  const [display, setDisplay] = useState(target);
  const prevRef = useRef(target);

  useEffect(() => {
    const from = prevRef.current;
    prevRef.current = target;
    if (from === target) return;
    const duration = 450;
    const start = performance.now();
    const raf = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(from + (target - from) * eased));
      if (t < 1) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [target]);

  return display;
}

export default function ModulesScreen({
  selectedSolution,
  selectedModules,
  onToggle,
  onNext,
  onSkipModules,
  onBack,
}: ModulesScreenProps) {
  const allowedIds = selectedSolution ? MODULES_BY_SITE_TYPE[selectedSolution] : null;
  const visibleModules = allowedIds
    ? MODULES.filter((m) => allowedIds.includes(m.id))
    : MODULES;

  const visibleCategories = MODULE_CATEGORIES.filter((cat) =>
    visibleModules.some((m) => m.category === cat)
  );

  // Resolve full set including auto-required dependencies
  const { all: resolvedIds, auto: autoIds, requiredBy } = resolveModuleDeps(selectedModules, allowedIds);
  const totalCount = resolvedIds.length;

  const rawPrice = calcTotalPrice(selectedSolution, resolvedIds);
  const animatedPrice = useAnimatedPrice(rawPrice);

  // Track cascade animation for newly auto-added modules
  const prevSelectedRef = useRef<string[]>([]);
  const [recentlyAdded, setRecentlyAdded] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    const prev = new Set(prevSelectedRef.current);
    const isAdding = selectedModules.some((id) => !prev.has(id));
    if (!isAdding) {
      prevSelectedRef.current = selectedModules;
      return;
    }
    const prevAuto = resolveModuleDeps([...prev], allowedIds).auto;
    const currAuto = resolveModuleDeps(selectedModules, allowedIds).auto;
    const newOnes = [...currAuto].filter((id) => !prevAuto.has(id));
    if (newOnes.length > 0) {
      const map = new Map(newOnes.map((id, i) => [id, i] as [string, number]));
      setRecentlyAdded(map);
      const t = setTimeout(() => setRecentlyAdded(new Map()), newOnes.length * 200 + 700);
      prevSelectedRef.current = selectedModules;
      return () => clearTimeout(t);
    }
    prevSelectedRef.current = selectedModules;
  }, [selectedModules, allowedIds]);

  return (
    <div className="modules-page">
      <div className="modules-header">
        {onBack && (
          <button className="btn-back" onClick={onBack}>← Назад</button>
        )}
        <span className="result-badge">НАСТРОЙКА САЙТА</span>
        <h2 className="result-title" style={{ marginTop: '12px', marginBottom: '0' }}>
          Выберите нужные модули
        </h2>
        <p className="modules-subtitle">
          {selectedSolution
            ? `Для «${selectedSolution}» — отметьте всё, что нужно`
            : 'Отметьте функции, которые нужны вашему сайту'}
        </p>
      </div>

      {visibleCategories.map((category) => {
        const items = visibleModules.filter((m) => m.category === category);
        return (
          <div key={category} className="module-category">
            <div className="module-category-label">{category}</div>
            <div className="module-grid">
              {items.map((mod) => {
                const isManual = selectedModules.includes(mod.id);
                const isAuto = autoIds.has(mod.id);
                const requiredByName = requiredBy.get(mod.id);

                const staggerIdx = recentlyAdded.get(mod.id);
                return (
                  <div
                    key={mod.id}
                    className={`module-card${isManual ? ' active' : ''}${isAuto ? ' auto-required' : ''}${staggerIdx !== undefined ? ' newly-added' : ''}`}
                    style={staggerIdx !== undefined ? { animationDelay: `${staggerIdx * 180}ms` } : undefined}
                    onClick={() => {
                      // Auto-required modules can't be toggled directly
                      if (!isAuto) onToggle(mod.id);
                    }}
                    title={isAuto ? `Требуется модулем «${requiredByName}»` : undefined}
                  >
                    <div className="module-card-icon">{mod.icon}</div>
                    <div className="module-card-name">{mod.name}</div>
                    <div className="module-card-desc">{mod.desc}</div>
                    {isAuto && (
                      <div className="module-required-badge">
                        🔗 требует «{requiredByName}»
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="modules-footer">
        <div className="modules-count">
          {totalCount === 0 ? (
            'Можно продолжить без модулей'
          ) : (
            <>
              Выбрано: <strong>{totalCount}</strong> модул{totalCount === 1 ? 'ь' : totalCount < 5 ? 'я' : 'ей'}
              {autoIds.size > 0 && (
                <span style={{ color: 'var(--accent)', opacity: 0.7 }}>
                  {' '}(+{autoIds.size} автоматически)
                </span>
              )}
              <div style={{ marginTop: '6px', fontSize: '15px', color: 'var(--accent)', fontWeight: 700 }}>
                от {formatPrice(animatedPrice)}
              </div>
            </>
          )}
        </div>
        <button className="btn-next" onClick={onNext}>
          Составить заявку →
        </button>
      </div>
      {onSkipModules && (
        <button className="btn-skip-modules" onClick={onSkipModules}>
          Не знаю, что выбрать — подберите за меня
        </button>
      )}
    </div>
  );
}
