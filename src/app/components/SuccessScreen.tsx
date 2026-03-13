'use client';

import { useState } from 'react';

interface SuccessScreenProps {
  onRestart: () => void;
  name?: string;
  resumeText?: string;
}

const NEXT_STEPS = [
  { icon: '📞', title: 'Звонок менеджера', desc: 'Свяжемся с вами в течение 2 часов в рабочее время' },
  { icon: '📄', title: 'Персональное КП', desc: 'Подготовим детальное коммерческое предложение под ваш проект' },
  { icon: '🚀', title: 'Старт работ', desc: 'После согласования ТЗ — приступаем в течение недели' },
];

export default function SuccessScreen({ onRestart, name, resumeText }: SuccessScreenProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!resumeText) return;
    navigator.clipboard.writeText(resumeText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="success-screen">
      <span className="rocket-icon">🚀</span>
      <h2 className="success-title">
        {name ? `${name}, заявка отправлена!` : 'Заявка отправлена!'}
      </h2>
      <p className="success-subtitle">
        Мы получили вашу заявку и скоро свяжемся с вами.
      </p>

      {/* ── Что будет дальше ───────────────────────────────── */}
      <div className="success-steps">
        {NEXT_STEPS.map((step, i) => (
          <div key={i} className="success-step">
            <div className="success-step-num">{i + 1}</div>
            <div className="success-step-icon">{step.icon}</div>
            <div className="success-step-body">
              <div className="success-step-title">{step.title}</div>
              <div className="success-step-desc">{step.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Менеджер ───────────────────────────────────────── */}
      <div className="success-manager">
        <div className="success-manager-avatar">👤</div>
        <div>
          <div className="success-manager-name">Алексей — ваш менеджер</div>
          <a href="https://t.me/your_manager" className="success-manager-contact">
            @your_manager в Telegram
          </a>
        </div>
      </div>

      {/* ── Кнопки ─────────────────────────────────────────── */}
      <div className="success-actions">
        {resumeText && (
          <button className="btn-copy-resume" onClick={handleCopy}>
            {copied ? '✓ Скопировано!' : '📋 Скопировать резюме заявки'}
          </button>
        )}
        <button className="btn-restart" onClick={onRestart}>
          Пройти ещё раз
        </button>
      </div>
    </div>
  );
}
