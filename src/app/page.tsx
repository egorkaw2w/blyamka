'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import type { Screen, Answers, StarData, ConfettiPiece, ParticleData } from './lib/types';
import { QUESTIONS, SCREEN_ORDER } from './lib/quizData';
import { MODULES, MODULES_BY_SITE_TYPE, resolveModuleDeps } from './lib/modulesData';
import { getResult } from './lib/resultLogic';
import Background from './components/Background';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import SiteTypeScreen from './components/SiteTypeScreen';
import ModulesScreen from './components/ModulesScreen';
import ContactScreen from './components/ContactScreen';
import SuccessScreen from './components/SuccessScreen';

export default function QuizPage() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [answers, setAnswers] = useState<Answers>({ q1: '', q2: '', q3: '', q4: '', q5: '' });
  const [particles, setParticles] = useState<ParticleData[]>([]);
  const [particleCounter, setParticleCounter] = useState(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [nameError, setNameError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [stars, setStars] = useState<StarData[]>([]);
  const [selectedModules, setSelectedModules] = useState<string[]>([]);
  const [selectedSolution, setSelectedSolution] = useState<string | null>(null);
  const [navHistory, setNavHistory] = useState<Screen[]>([]);
  const [skipModules, setSkipModules] = useState(false);
  const [refSource, setRefSource] = useState<string | null>(null);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const screenRef = useRef<HTMLDivElement>(null);
  const skipHistoryRef = useRef(false);
  const isGoingBackRef = useRef(false);

  /* Read ?ref= from URL */
  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get('ref');
    if (ref) setRefSource(ref);
  }, []);

  /* Generate stars on mount */
  useEffect(() => {
    const starColors = ['#ffffff', '#ffffff', '#ffffff', '#c0d8ff', '#d8b4ff', '#b4e4ff', '#ffe8b4'];
    const generated: StarData[] = Array.from({ length: 120 }, (_, i) => {
      const rand = Math.random();
      const tier = rand < 0.70 ? 0 : rand < 0.92 ? 1 : 2;
      const sz = tier === 0 ? '1px' : tier === 1 ? '2px' : `${(2.5 + Math.random()).toFixed(1)}px`;
      const col = tier === 2
        ? starColors[Math.floor(Math.random() * starColors.length)]
        : tier === 1
          ? starColors[Math.floor(Math.random() * 4)]
          : '#ffffff';
      return {
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        d: `${(tier === 2 ? 4 + Math.random() * 4 : 2 + Math.random() * 5).toFixed(1)}s`,
        delay: `-${(Math.random() * 6).toFixed(1)}s`,
        op: `${(tier === 2 ? 0.7 + Math.random() * 0.3 : 0.15 + Math.random() * 0.7).toFixed(2)}`,
        sz,
        col,
        glow: tier,
      };
    });
    setStars(generated);
  }, []);

  /* ── Restore progress from localStorage ─────────────────── */
  const SAVE_KEY = 'quiz_progress_v1';

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SAVE_KEY);
      if (!saved) return;
      const d = JSON.parse(saved) as {
        currentScreen?: string;
        answers?: typeof answers;
        selectedModules?: string[];
        selectedSolution?: string | null;
        name?: string;
        phone?: string;
        navHistory?: string[];
      };
      if (d.answers) setAnswers(d.answers);
      if (d.selectedModules) setSelectedModules(d.selectedModules);
      if (d.selectedSolution !== undefined) setSelectedSolution(d.selectedSolution);
      if (d.name) setName(d.name);
      if (d.phone) setPhone(d.phone);
      if (d.navHistory) setNavHistory(d.navHistory as Screen[]);
      if (d.currentScreen && d.currentScreen !== 'success' && d.currentScreen !== 'welcome') {
        setCurrentScreen(d.currentScreen as Screen);
        const screenNames: Record<string, string> = {
          q1: 'Вопрос 1', q2: 'Вопрос 2', q3: 'Вопрос 3', q4: 'Вопрос 4', q5: 'Вопрос 5',
          result: 'Результат', sitetype: 'Выбор типа', modules: 'Модули', contact: 'Заявка',
        };
        const label = screenNames[d.currentScreen] ?? d.currentScreen;
        setToast(`↩ Прогресс восстановлен — продолжаем с «${label}»`);
        if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
        toastTimerRef.current = setTimeout(() => setToast(null), 3500);
      }
    } catch {}
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── Save progress to localStorage ─────────────────────── */
  useEffect(() => {
    if (currentScreen === 'welcome') return;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        currentScreen, answers, selectedModules, selectedSolution, name, phone, navHistory,
      }));
    } catch {}
  }, [currentScreen, answers, selectedModules, selectedSolution, name, phone, navHistory]);

  /* Screen transition */
  const goToScreen = useCallback(
    (next: Screen) => {
      if (isTransitioning) return;
      setIsTransitioning(true);

      if (!skipHistoryRef.current) {
        setNavHistory((prev) => [...prev, currentScreen]);
      }
      skipHistoryRef.current = false;

      const goingBack = isGoingBackRef.current;
      isGoingBackRef.current = false;

      const el = screenRef.current;
      if (el) {
        el.classList.remove('screen-enter', 'screen-enter-back');
        el.classList.add(goingBack ? 'screen-exit-back' : 'screen-exit');

        const onEnd = (e: AnimationEvent) => {
          if (e.target !== el) return;
          el.removeEventListener('animationend', onEnd);
          el.classList.remove('screen-exit', 'screen-exit-back');
          el.classList.add('screen-hidden');
          setCurrentScreen(next);
          setIsTransitioning(false);
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              el.classList.remove('screen-hidden');
              el.classList.add(goingBack ? 'screen-enter-back' : 'screen-enter');
            });
          });
        };
        el.addEventListener('animationend', onEnd);
      } else {
        setCurrentScreen(next);
        setIsTransitioning(false);
      }
    },
    [isTransitioning, currentScreen]
  );

  /* Go back */
  const goBack = useCallback(() => {
    if (isTransitioning || navHistory.length === 0) return;
    const prev = navHistory[navHistory.length - 1];
    setNavHistory((h) => h.slice(0, -1));
    skipHistoryRef.current = true;
    isGoingBackRef.current = true;
    goToScreen(prev);
  }, [isTransitioning, navHistory, goToScreen]);

  /* Spawn particles */
  const spawnParticles = useCallback(
    (cardEl: HTMLElement) => {
      const rect = cardEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const newParticles: ParticleData[] = Array.from({ length: 6 }, (_, i) => {
        const angle = (i / 6) * 2 * Math.PI + Math.random() * 0.5;
        const dist = 30 + Math.random() * 30;
        return {
          id: particleCounter + i,
          x: cx,
          y: cy,
          px: `${Math.cos(angle) * dist}px`,
          py: `${Math.sin(angle) * dist}px`,
        };
      });

      setParticleCounter((c) => c + 6);
      setParticles((prev) => [...prev, ...newParticles]);

      const ids = newParticles.map((p) => p.id);
      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => !ids.includes(p.id)));
      }, 600);
    },
    [particleCounter]
  );

  /* Select answer */
  const selectAnswer = useCallback(
    (questionId: keyof Answers, value: string, cardEl: HTMLElement) => {
      setAnswers((prev) => ({ ...prev, [questionId]: value }));
      spawnParticles(cardEl);
    },
    [spawnParticles]
  );

  /* Restart */
  const handleRestart = useCallback(() => {
    setAnswers({ q1: '', q2: '', q3: '', q4: '', q5: '' });
    setName('');
    setPhone('');
    setNameError(false);
    setPhoneError(false);
    setConfetti([]);
    setSelectedModules([]);
    setSelectedSolution(null);
    setNavHistory([]);
    setSkipModules(false);
    try { localStorage.removeItem(SAVE_KEY); } catch {}
    skipHistoryRef.current = true;
    goToScreen('welcome');
  }, [goToScreen]);

  /* Next screen */
  const handleNext = useCallback(() => {
    const idx = SCREEN_ORDER.indexOf(currentScreen);
    if (idx < SCREEN_ORDER.length - 1) {
      goToScreen(SCREEN_ORDER[idx + 1]);
    }
  }, [currentScreen, goToScreen]);

  /* Choose solution from result screen */
  const handleChooseSolution = useCallback((cardIdx: number) => {
    const data = getResult(answers);
    if (data) {
      setSelectedSolution(data.cards[cardIdx].name);
    }
    goToScreen('modules');
  }, [answers, goToScreen]);

  /* Toggle module */
  const toggleModule = useCallback((id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  }, []);

  /* Skip modules */
  const handleSkipModules = useCallback(() => {
    setSkipModules(true);
    goToScreen('contact');
  }, [goToScreen]);

  /* Form submit */
  const handleSubmit = useCallback(() => {
    let hasError = false;
    if (!name.trim()) {
      setNameError(true);
      hasError = true;
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 11) {
      setPhoneError(true);
      hasError = true;
    }
    if (hasError) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);

      const colors = ['#7c6fff', '#a090ff', '#5040bb', '#fff'];
      const pieces: ConfettiPiece[] = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        color: colors[Math.floor(Math.random() * colors.length)],
        cx: `${(Math.random() - 0.5) * 300}px`,
        cr: `${(Math.random() - 0.5) * 720}deg`,
        delay: `${(Math.random() * 0.4).toFixed(2)}s`,
      }));
      setConfetti(pieces);
      goToScreen('success');
      setTimeout(() => setConfetti([]), 2500);
    }, 1000);
  }, [name, phone, goToScreen]);

  /* Derived values */
  const currentQuestion = QUESTIONS.find((q) => q.screen === currentScreen);
  const currentAnswerKey = currentQuestion?.id as keyof Answers | undefined;
  const currentAnswer = currentAnswerKey ? answers[currentAnswerKey] : '';
  const isLastQuestion = currentScreen === 'q5';

  const resultData = getResult(answers);

  const resolvedModuleIds = resolveModuleDeps(
    selectedModules,
    selectedSolution ? MODULES_BY_SITE_TYPE[selectedSolution] : null
  ).all;

  const canGoBack = navHistory.length > 0;

  /* Resume text for success screen */
  const resolvedModuleObjects = MODULES.filter((m) => resolvedModuleIds.includes(m.id));
  const resumeText = [
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    selectedSolution ? `Решение: ${selectedSolution}` : null,
    resolvedModuleObjects.length > 0
      ? `Модули: ${resolvedModuleObjects.map((m) => m.name).join(', ')}`
      : null,
    skipModules ? 'Примечание: клиент просит подобрать модули' : null,
    refSource ? `Источник: ${refSource}` : null,
  ].filter(Boolean).join('\n');

  /* Funnel stepper (result → modules → contact) */
  const FUNNEL = [
    { key: 'result', label: 'Решение' },
    { key: 'modules', label: 'Модули' },
    { key: 'contact', label: 'Заявка' },
  ] as const;
  const funnelIdx = currentScreen === 'result' || currentScreen === 'sitetype' ? 0
    : currentScreen === 'modules' ? 1
    : currentScreen === 'contact' ? 2
    : -1;

  return (
    <div className="app-wrapper">
      <Background stars={stars} confetti={confetti} particles={particles} />
      {toast && (
        <div className="toast toast-enter">
          <span className="toast-icon">↩</span>
          {toast}
        </div>
      )}

      <div
        className={`screen screen-enter${currentScreen === 'result' ? ' result-mode' : ''}${currentScreen === 'sitetype' ? ' sitetype-mode' : ''}`}
        ref={screenRef}
      >
        {funnelIdx >= 0 && (
          <div className="funnel-stepper">
            {FUNNEL.map((step, i) => (
              <div key={step.key} style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className={`funnel-step${i === funnelIdx ? ' funnel-active' : i < funnelIdx ? ' funnel-done' : ''}`}>
                  <div className="funnel-dot">{i < funnelIdx ? '✓' : i + 1}</div>
                  <div className="funnel-label">{step.label}</div>
                </div>
                {i < FUNNEL.length - 1 && (
                  <div className={`funnel-line${i < funnelIdx ? ' funnel-line-done' : ''}`} />
                )}
              </div>
            ))}
          </div>
        )}
        {currentScreen === 'welcome' && (
          <WelcomeScreen
            onStart={() => goToScreen('q1')}
            onSkip={() => { setSelectedSolution(null); setSelectedModules([]); goToScreen('sitetype'); }}
          />
        )}

        {currentQuestion && (
          <QuizScreen
            question={currentQuestion}
            currentAnswer={currentAnswer}
            isTransitioning={isTransitioning}
            onSelect={(value, el) => {
              if (currentAnswerKey) selectAnswer(currentAnswerKey, value, el);
            }}
            onNext={handleNext}
            isLast={isLastQuestion}
            currentScreen={currentScreen}
            onBack={canGoBack ? goBack : undefined}
          />
        )}

        {currentScreen === 'result' && resultData && (
          <ResultScreen
            resultData={resultData}
            onChoose={handleChooseSolution}
            onBack={canGoBack ? goBack : undefined}
          />
        )}

        {currentScreen === 'sitetype' && (
          <SiteTypeScreen
            onChoose={(solutionName) => {
              setSelectedSolution(solutionName);
              goToScreen('modules');
            }}
            onBack={canGoBack ? goBack : undefined}
          />
        )}

        {currentScreen === 'modules' && (
          <ModulesScreen
            selectedSolution={selectedSolution}
            selectedModules={selectedModules}
            onToggle={toggleModule}
            onNext={() => goToScreen('contact')}
            onSkipModules={handleSkipModules}
            onBack={canGoBack ? goBack : undefined}
          />
        )}

        {currentScreen === 'contact' && (
          <ContactScreen
            selectedSolution={selectedSolution}
            selectedModules={MODULES.filter((m) => resolvedModuleIds.includes(m.id))}
            manualModuleIds={selectedModules}
            skipModules={skipModules}
            name={name}
            phone={phone}
            nameError={nameError}
            phoneError={phoneError}
            isSubmitting={isSubmitting}
            onNameChange={(v) => { setName(v); setNameError(false); }}
            onPhoneChange={(v) => { setPhone(v); setPhoneError(false); }}
            onSubmit={handleSubmit}
            onBack={canGoBack ? goBack : undefined}
          />
        )}

        {currentScreen === 'success' && (
          <SuccessScreen
            onRestart={handleRestart}
            name={name}
            resumeText={resumeText}
          />
        )}
      </div>
    </div>
  );
}
