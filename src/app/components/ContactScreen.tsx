'use client';

import { useState, useEffect, useRef } from 'react';
import type { SiteModule } from '../lib/types';
import { calcTotalPrice, formatPrice } from '../lib/pricing';
import ProjectPassport from './ProjectPassport';
import ClientJourney from './ClientJourney';

interface ContactScreenProps {
  selectedSolution: string | null;
  selectedModules: SiteModule[];     // all resolved (manual + auto-deps)
  manualModuleIds: string[];          // only manually selected IDs
  skipModules?: boolean;
  name: string;
  phone: string;
  nameError: boolean;
  phoneError: boolean;
  isSubmitting: boolean;
  onNameChange: (v: string) => void;
  onPhoneChange: (v: string) => void;
  onSubmit: () => void;
  onBack?: () => void;
}

export default function ContactScreen({
  selectedSolution,
  selectedModules,
  manualModuleIds,
  skipModules,
  name,
  phone,
  nameError,
  phoneError,
  isSubmitting,
  onNameChange,
  onPhoneChange,
  onSubmit,
  onBack,
}: ContactScreenProps) {
  const [showPassport, setShowPassport] = useState(false);
  const [showJourney, setShowJourney] = useState(false);

  // Shake on phone error
  const [shakePhone, setShakePhone] = useState(false);
  const prevPhoneError = useRef(false);
  useEffect(() => {
    if (phoneError && !prevPhoneError.current) {
      setShakePhone(true);
      const t = setTimeout(() => setShakePhone(false), 650);
      return () => clearTimeout(t);
    }
    prevPhoneError.current = phoneError;
  }, [phoneError]);

  // Countdown to end of next Friday (urgency)
  const [countdown, setCountdown] = useState('');
  const [discountDeadline, setDiscountDeadline] = useState('');

  useEffect(() => {
    const getDeadline = () => {
      const now = new Date();
      const day = now.getDay(); // 0=Sun ... 6=Sat
      const daysToFriday = day <= 5 ? (5 - day) || 7 : 6;
      const friday = new Date(now);
      friday.setDate(now.getDate() + daysToFriday);
      friday.setHours(23, 59, 59, 0);
      return friday;
    };
    const deadline = getDeadline();
    setDiscountDeadline(deadline.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }));

    const tick = () => {
      const now = new Date();
      const diff = deadline.getTime() - now.getTime();
      if (diff <= 0) { setCountdown('00:00:00'); return; }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const parts = d > 0
        ? `${d}д ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
        : `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      setCountdown(parts);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const formatPhone = (raw: string): string => {
    // Strip everything non-digit, cap at 11 digits (country + 10)
    let digits = raw.replace(/\D/g, '');
    // Normalise leading 8 → 7
    if (digits.startsWith('8')) digits = '7' + digits.slice(1);
    else if (!digits.startsWith('7') && digits.length > 0) digits = '7' + digits;
    digits = digits.slice(0, 11);
    if (digits.length === 0) return '';
    const n = digits.slice(1); // 10 digits after country code
    let result = '+7';
    if (n.length === 0) return result;
    result += ' (' + n.slice(0, Math.min(3, n.length));
    if (n.length < 3) return result;
    result += ') ' + n.slice(3, Math.min(6, n.length));
    if (n.length < 6) return result;
    result += '-' + n.slice(6, Math.min(8, n.length));
    if (n.length < 8) return result;
    result += '-' + n.slice(8, 10);
    return result;
  };

  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    onPhoneChange(formatted);
  };

  const allModuleIds = selectedModules.map((m) => m.id);
  const autoModules = selectedModules.filter((m) => !manualModuleIds.includes(m.id));
  const manualModules = selectedModules.filter((m) => manualModuleIds.includes(m.id));
  const totalPrice = calcTotalPrice(selectedSolution, allModuleIds);

  return (
    <div>
      {onBack && (
        <button className="btn-back" onClick={onBack} style={{ marginBottom: '16px' }}>← Назад</button>
      )}
      <div style={{ marginBottom: '20px' }}>
        <span className="result-badge">ПОЧТИ ГОТОВО</span>
      </div>
      <h2 className="result-title">
        Оставьте контакты — всё остальное мы возьмём на себя
      </h2>
      <p className="result-desc">
        Мы свяжемся с вами и уточним детали по выбранному проекту
      </p>

      {/* ── Urgency banner ───────────────────────────────────── */}
      {countdown && (
        <div className="urgency-banner">
          <span className="urgency-icon">🔥</span>
          <span className="urgency-text">Скидка 10% при заказе до {discountDeadline}</span>
          <span className="urgency-countdown">{countdown}</span>
        </div>
      )}

      {/* ── Price display ─────────────────────────────────────── */}
      <div className="price-display">
        <span className="price-from">Стоимость проекта от</span>
        <span className="price-value">{formatPrice(totalPrice)}</span>
      </div>

      {/* ── Summary ───────────────────────────────────────────── */}
      <div className="contact-summary">
        <div className="contact-summary-label">Ваш запрос</div>
        {selectedSolution && (
          <div className="contact-summary-solution">Решение: {selectedSolution}</div>
        )}
        {selectedModules.length > 0 ? (
          <div className="contact-modules-chips">
            {manualModules.map((mod) => (
              <span key={mod.id} className="contact-module-chip">
                {mod.icon} {mod.name}
              </span>
            ))}
            {autoModules.map((mod) => (
              <span key={mod.id} className="contact-module-chip contact-module-chip-auto">
                🔗 {mod.name}
              </span>
            ))}
          </div>
        ) : (
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Модули не выбраны
          </div>
        )}
      </div>

      {/* ── Action buttons ────────────────────────────────────── */}
      <div className="contact-actions">
        <button
          className="btn-action"
          onClick={() => setShowPassport(true)}
        >
          📋 Паспорт проекта
        </button>
        <button
          className="btn-action"
          onClick={() => setShowJourney(true)}
        >
          🗺️ Клиентский путь
        </button>
      </div>

      {/* ── Skip modules note ─────────────────────────────────── */}
      {skipModules && (
        <div className="skip-modules-note">
          🤝 Менеджер подберёт модули индивидуально при звонке
        </div>
      )}

      {/* ── Form ──────────────────────────────────────────────── */}
      <div className="contact-form">
        <input
          className={`form-input${nameError ? ' error' : ''}`}
          type="text"
          placeholder="Ваше имя"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
        />
        <input
          className={`form-input${phoneError ? ' error' : ''}${shakePhone ? ' shake' : ''}`}
          type="tel"
          placeholder="+7 (___) ___-__-__"
          value={phone}
          onChange={handlePhoneInput}
        />
        <button
          className="btn-submit"
          onClick={onSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting
            ? 'Отправляем...'
            : selectedSolution
              ? `Хочу ${selectedSolution} →`
              : 'Отправить заявку →'}
        </button>
      </div>

      {/* ── Modals ────────────────────────────────────────────── */}
      {showPassport && (
        <ProjectPassport
          solutionName={selectedSolution}
          manualModules={manualModules}
          autoModules={autoModules}
          onClose={() => setShowPassport(false)}
        />
      )}
      {showJourney && (
        <ClientJourney
          solutionName={selectedSolution}
          moduleIds={allModuleIds}
          onClose={() => setShowJourney(false)}
        />
      )}
    </div>
  );
}
