import type { Screen } from './types';

export const QUESTIONS = [
  {
    id: 'q1' as const,
    screen: 'q1' as Screen,
    title: 'Что должен делать сайт?',
    options: [
      { icon: '💰', label: 'Продавать', value: 'sell' },
      { icon: '🏢', label: 'Рассказывать о нас', value: 'brand' },
      { icon: '📰', label: 'Освещать темы', value: 'media' },
      { icon: '⚙️', label: 'Сервис / инструмент', value: 'service' },
    ],
    singleCol: false,
    step: 1,
  },
  {
    id: 'q2' as const,
    screen: 'q2' as Screen,
    title: 'Кто ваши клиенты?',
    options: [
      { icon: '👤', label: 'Физлица', value: 'b2c' },
      { icon: '🤝', label: 'Бизнес (B2B)', value: 'b2b' },
      { icon: '🔀', label: 'Смешанная аудитория', value: 'mixed' },
      { icon: '🏠', label: 'Внутренняя (сотрудники)', value: 'internal' },
    ],
    singleCol: false,
    step: 2,
  },
  {
    id: 'q3' as const,
    screen: 'q3' as Screen,
    title: 'Есть ли уже что-то?',
    options: [
      { icon: '🌱', label: 'Нет ничего — начинаем с нуля', value: 'none' },
      { icon: '🔄', label: 'Есть старый сайт — нужен редизайн', value: 'old' },
      { icon: '🧩', label: 'Есть дизайн/ТЗ — нужна разработка', value: 'partial' },
    ],
    singleCol: true,
    step: 3,
  },
  {
    id: 'q4' as const,
    screen: 'q4' as Screen,
    title: 'Когда нужен результат?',
    options: [
      { icon: '⚡', label: 'Срочно (до 2 недель)', value: 'fast' },
      { icon: '📅', label: 'В течение месяца', value: 'month' },
      { icon: '🗓️', label: 'Не горит (1–3 месяца)', value: 'quarter' },
      { icon: '🔍', label: 'Изучаю рынок', value: 'exploring' },
    ],
    singleCol: false,
    step: 4,
  },
  {
    id: 'q5' as const,
    screen: 'q5' as Screen,
    title: 'Бюджет на проект?',
    options: [
      { icon: '🌿', label: 'до 100 000 ₽', value: 'low' },
      { icon: '🔥', label: '100–300 000 ₽', value: 'mid' },
      { icon: '💎', label: '300 000+ ₽', value: 'high' },
      { icon: '🤷', label: 'Не знаю', value: 'unknown' },
    ],
    singleCol: false,
    step: 5,
  },
];

export const SCREEN_ORDER: Screen[] = ['welcome', 'q1', 'q2', 'q3', 'q4', 'q5', 'result', 'modules', 'contact', 'success'];

export const PROGRESS: Record<Screen, number> = {
  welcome: 0,
  q1: 20,
  q2: 40,
  q3: 60,
  q4: 80,
  q5: 95,
  result: 100,
  sitetype: 100,
  modules: 100,
  contact: 100,
  success: 100,
};
