'use client';

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { SOLUTIONS_DETAIL } from '../lib/resultLogic';

interface SiteTypeScreenProps {
  onChoose: (solutionName: string) => void;
  onBack?: () => void;
}

const SITE_TYPE_CATEGORIES = [
  {
    label: 'Продажи',
    icon: '💰',
    types: ['Лендинг с оплатой', 'Мини-каталог', 'Интернет-магазин', 'Воронка + CRM', 'Лендинг + воронка'],
  },
  {
    label: 'Бизнес',
    icon: '🏢',
    types: ['B2B-сайт', 'Корпоративный портал', 'Имиджевый сайт', 'Сайт-визитка'],
  },
  {
    label: 'Контент',
    icon: '📰',
    types: ['Медиа/блог', 'Контент-платформа'],
  },
  {
    label: 'Сервисы',
    icon: '⚙️',
    types: ['MVP веб-сервиса', 'Внутренний инструмент'],
  },
];

function HintModalPortal({
  name,
  text,
  onClose,
}: {
  name: string;
  text: string;
  onClose: () => void;
}) {
  const ref = useRef<Element | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    ref.current = document.body;
    setMounted(true);
  }, []);

  if (!mounted || !ref.current) return null;

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Закрыть">✕</button>
        <div className="modal-title">{name}</div>
        <p className="modal-text">{text}</p>
      </div>
    </div>,
    ref.current
  );
}

export default function SiteTypeScreen({ onChoose, onBack }: SiteTypeScreenProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [hintOpen, setHintOpen] = useState(false);

  const detail = selected ? SOLUTIONS_DETAIL[selected] : null;

  return (
    <div className="sitetype-layout">
      {/* Left: type picker */}
      <div className="sitetype-picker">
        <div className="sitetype-header">
          {onBack && (
            <button className="btn-back" onClick={onBack}>← Назад</button>
          )}
          <span className="result-badge">Я ЗНАЮ ЧЕГО ХОЧУ</span>
          <h2 className="sitetype-title">Выберите тип сайта</h2>
          <p className="sitetype-subtitle">
            Нажмите на подходящий вариант — потом выберете нужные модули
          </p>
        </div>

        <div className="sitetype-categories">
          {SITE_TYPE_CATEGORIES.map((cat) => (
            <div key={cat.label} className="sitetype-category">
              <div className="sitetype-category-label">
                <span>{cat.icon}</span>
                {cat.label}
              </div>
              <div className="sitetype-grid">
                {cat.types.map((typeName) => {
                  const isSelected = selected === typeName;
                  return (
                    <div
                      key={typeName}
                      className={`sitetype-card${isSelected ? ' sitetype-card-selected' : ''}`}
                      onClick={() => setSelected(isSelected ? null : typeName)}
                    >
                      {isSelected && <span className="sitetype-check">✓</span>}
                      <div className="sitetype-card-name">{typeName}</div>
                      {SOLUTIONS_DETAIL[typeName] && (
                        <div className="sitetype-card-timeline">{SOLUTIONS_DETAIL[typeName].timeline}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: detail panel */}
      <div className="sitetype-detail">
        {!selected && (
          <div className="sitetype-detail-empty">
            <div className="sitetype-detail-empty-icon">←</div>
            <p>Выберите тип сайта, чтобы увидеть подробности</p>
          </div>
        )}

        {selected && detail && (
          <div className="compare-card compare-selected sitetype-compare-card">
            <div className="compare-card-header">
              <div>
                <div className="compare-card-name">{selected}</div>
              </div>
              <div className="compare-card-actions">
                <span className="compare-check">✓</span>
                <button
                  className="hint-btn"
                  onClick={() => setHintOpen(true)}
                  aria-label="Что это такое?"
                >
                  ?
                </button>
              </div>
            </div>

            <div className="compare-card-timeline">{detail.timeline}</div>
            <div className="compare-card-bestfor">Лучше если: {detail.bestFor}</div>

            <ul className="compare-features">
              {detail.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>

            <div className="compare-card-footer">
              <Link
                href={`/portfolio?type=${encodeURIComponent(selected)}`}
                className="btn-portfolio-link"
              >
                Примеры →
              </Link>
              <button
                className="btn-want btn-want-selected"
                onClick={() => onChoose(selected)}
              >
                Выбрать модули →
              </button>
            </div>
          </div>
        )}
      </div>

      {hintOpen && selected && detail && (
        <HintModalPortal
          name={selected}
          text={detail.hint}
          onClose={() => setHintOpen(false)}
        />
      )}
    </div>
  );
}
