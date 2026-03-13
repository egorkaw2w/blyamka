'use client';

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import type { ResultData } from '../lib/types';
import SiteWireframe from './SiteWireframe';

interface ResultScreenProps {
  resultData: ResultData;
  onChoose: (cardIdx: number) => void;
  onBack?: () => void;
}

interface HintModal {
  name: string;
  text: string;
}

function HintModalPortal({ modal, onClose }: { modal: HintModal; onClose: () => void }) {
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
        <div className="modal-title">{modal.name}</div>
        <p className="modal-text">{modal.text}</p>
      </div>
    </div>,
    ref.current
  );
}

export default function ResultScreen({ resultData, onChoose, onBack }: ResultScreenProps) {
  const [hintModal, setHintModal] = useState<HintModal | null>(null);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);

  const selected = selectedCard !== null ? resultData.cards[selectedCard] : null;

  return (
    <>
      {onBack && (
        <button className="btn-back" onClick={onBack} style={{ marginBottom: '16px' }}>← Назад</button>
      )}
      <div className="result-layout">
        {/* Left: comparison panel */}
        <div className="comparison-panel">
          <div className="comparison-title">Сравнение вариантов</div>
          <div className="compare-cards">
            {resultData.cards.map((card, idx) => {
              const isSelected = selectedCard === idx;
              const isDimmed = selectedCard !== null && !isSelected;
              return (
                <div
                  key={idx}
                  className={`compare-card${isSelected ? ' compare-selected' : ''}${isDimmed ? ' compare-dimmed' : ''}`}
                >
                  <div className="compare-card-header">
                    <div>
                      <div className="compare-card-name">{card.name}</div>
                      <div className="compare-card-price">{card.price}</div>
                    </div>
                    <div className="compare-card-actions">
                      {isSelected && <span className="compare-check">✓</span>}
                      <button
                        className="hint-btn"
                        onClick={() => setHintModal({ name: card.name, text: card.hint })}
                        aria-label="Что это такое?"
                      >
                        ?
                      </button>
                    </div>
                  </div>

                  <div className="compare-card-timeline">{card.timeline}</div>
                  <div className="compare-card-bestfor">Лучше если: {card.bestFor}</div>

                  <ul className="compare-features">
                    {card.features.map((feature, fIdx) => (
                      <li key={fIdx}>{feature}</li>
                    ))}
                  </ul>

                  <div className="compare-card-footer">
                    <Link
                      href={`/portfolio?type=${encodeURIComponent(card.name)}`}
                      className="btn-portfolio-link"
                    >
                      Примеры →
                    </Link>
                    <button
                      className={`btn-want${isSelected ? ' btn-want-selected' : ''}`}
                      onClick={() => setSelectedCard(isSelected ? null : idx)}
                    >
                      {isSelected ? '✓ Выбрано' : 'Хочу это'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          {selectedCard === null && (
            <div className="compare-note">
              Оба варианта подходят — выбор зависит от бюджета и задач
            </div>
          )}
        </div>

        {/* Right: result panel */}
        <div className="result-form-panel">
          <div style={{ marginBottom: '20px' }}>
            <span className="result-badge">ВАШЕ РЕШЕНИЕ ГОТОВО</span>
          </div>
          <h2 className="result-title">{resultData.title}</h2>
          <p className="result-desc">{resultData.description}</p>

          {/* ── Social proof ──────────────────────────────────── */}
          <div className="social-proof">
            <div className="social-stat">
              <span className="social-stat-icon">🏆</span>
              <span>В этом году <strong>73 компании</strong> получили сайт с нашей помощью</span>
            </div>
            <div className="social-reviews">
              <div className="social-review">
                «Запустили интернет-магазин за 3 недели, заказы пошли в первый же день» —{' '}
                <cite>Артём, Москва</cite>
              </div>
              <div className="social-review">
                «Сделали корпоративный сайт и сразу получили 5 входящих заявок» —{' '}
                <cite>Марина, Санкт-Петербург</cite>
              </div>
            </div>
          </div>

          {selected && (
            <div className="selected-solution-label">
              <span className="selected-solution-icon">✦</span>
              Вы выбрали: <strong>{selected.name}</strong>
            </div>
          )}
          {selected && (
            <SiteWireframe solutionName={selected.name} />
          )}
          {selected && (
            <button className="btn-submit" onClick={() => onChoose(selectedCard!)}>
              Настроить модули →
            </button>
          )}
          {!selected && (
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '12px' }}>
              Выберите вариант слева, чтобы продолжить
            </p>
          )}
        </div>
      </div>

      {hintModal && (
        <HintModalPortal modal={hintModal} onClose={() => setHintModal(null)} />
      )}
    </>
  );
}
