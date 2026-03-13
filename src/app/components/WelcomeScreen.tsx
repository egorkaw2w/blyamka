interface WelcomeScreenProps {
  onStart: () => void;
  onSkip: () => void;
}

export default function WelcomeScreen({ onStart, onSkip }: WelcomeScreenProps) {
  const cards = [
    { icon: '🌐', label: 'Сайт', active: true },
    { icon: '📱', label: 'Приложение', active: false },
    { icon: '🤖', label: 'Бот', active: false },
    { icon: '✏️', label: 'Дизайн', active: false },
  ] as const;

  return (
    <div>
      <h1 className="welcome-title">
        Создадим <span className="accent-word">сайт</span>,<br />
        который работает
      </h1>
      <p className="welcome-subtitle">
        Пара вопросов — и мы поймём, что нужно именно вам.
        <br />
        Займёт меньше 2 минут.
      </p>
      <div className="product-grid">
        {cards.map((card) => (
          <div
            key={card.label}
            className={`product-card ${card.active ? 'active' : 'inactive'}`}
            onClick={() => {
              if (card.active) onStart();
            }}
          >
            <div className="product-card-icon">{card.icon}</div>
            <div className="product-card-label">{card.label}</div>
            {!card.active && (
              <div className="product-card-badge">Скоро</div>
            )}
          </div>
        ))}
      </div>
      <button className="btn-skip-quiz" onClick={onSkip}>
        Я знаю чего хочу — выбрать тип сайта →
      </button>
    </div>
  );
}
