import { QUESTIONS, PROGRESS } from '../lib/quizData';
import type { Screen } from '../lib/types';

interface QuizScreenProps {
  question: (typeof QUESTIONS)[number];
  currentAnswer: string;
  isTransitioning: boolean;
  onSelect: (value: string, el: HTMLElement) => void;
  onNext: () => void;
  isLast: boolean;
  currentScreen: Screen;
  onBack?: () => void;
}

export default function QuizScreen({
  question,
  currentAnswer,
  isTransitioning,
  onSelect,
  onNext,
  isLast,
  currentScreen,
  onBack,
}: QuizScreenProps) {
  return (
    <div>
      <div className="quiz-header">
        {onBack && (
          <button className="btn-back" onClick={onBack}>← Назад</button>
        )}
        <div className="progress-bar-track">
          <div
            className="progress-bar-fill"
            style={{ width: `${PROGRESS[currentScreen]}%` }}
          />
        </div>
        <div className="quiz-meta">
          <span className="step-label">ВОПРОС {question.step} ИЗ 5</span>
          <div className="dots-row">
            {[1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className={`dot ${n <= question.step ? 'filled' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>

      <h2 className="question-title">{question.title}</h2>

      <div className={`options-grid${question.singleCol ? ' single-col' : ''}`}>
        {question.options.map((opt) => {
          const isSelected = currentAnswer === opt.value;
          return (
            <div
              key={opt.value}
              className={`option-card${isSelected ? ' selected' : ''}`}
              onClick={(e) => {
                onSelect(opt.value, e.currentTarget);
              }}
            >
              <span className="option-icon">{opt.icon}</span>
              <span className="option-label">{opt.label}</span>
              {isSelected && <span className="option-checkmark">✓</span>}
            </div>
          );
        })}
      </div>

      <button
        className={`btn-next${currentAnswer ? ' revealed' : ''}`}
        disabled={!currentAnswer || isTransitioning}
        onClick={onNext}
      >
        {isLast ? 'Получить решение →' : 'Далее →'}
      </button>
    </div>
  );
}
