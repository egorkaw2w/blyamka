/** Price added per module on top of the base solution price (in RUB). */
export const MODULE_PRICES: Record<string, number> = {
  auth:          15_000,
  profile:       12_000,
  notifications:  8_000,
  catalog:       20_000,
  search:        10_000,
  favorites:      8_000,
  reviews:       10_000,
  cart:          15_000,
  payment:       25_000,
  orders:        12_000,
  promo:         10_000,
  blog:          15_000,
  gallery:        8_000,
  forms:          5_000,
  crm:           20_000,
  analytics:     10_000,
  chat:           8_000,
  admin:         20_000,
};

/** Starting (base) price for each solution type before any modules. */
export const SOLUTION_BASE_PRICES: Record<string, number> = {
  'Лендинг с оплатой':     60_000,
  'Мини-каталог':         120_000,
  'Интернет-магазин':     150_000,
  'Воронка + CRM':        200_000,
  'Лендинг + воронка':     80_000,
  'B2B-сайт':             120_000,
  'Корпоративный портал': 250_000,
  'Имиджевый сайт':       100_000,
  'Сайт-визитка':          50_000,
  'Медиа/блог':            90_000,
  'Контент-платформа':    200_000,
  'MVP веб-сервиса':      250_000,
  'Внутренний инструмент':180_000,
};

/** Base duration range [minDays, maxDays] per solution without extra modules. */
const SOLUTION_BASE_DAYS: Record<string, [number, number]> = {
  'Лендинг с оплатой':     [7,  14],
  'Мини-каталог':          [14, 21],
  'Интернет-магазин':      [28, 56],
  'Воронка + CRM':         [28, 42],
  'Лендинг + воронка':     [14, 28],
  'B2B-сайт':              [21, 35],
  'Корпоративный портал':  [42, 70],
  'Имиджевый сайт':        [21, 35],
  'Сайт-визитка':          [7,  14],
  'Медиа/блог':            [21, 35],
  'Контент-платформа':     [42, 70],
  'MVP веб-сервиса':       [42, 70],
  'Внутренний инструмент': [28, 56],
};

/** Extra development days added by each module. */
const MODULE_DAYS: Record<string, number> = {
  auth: 5, profile: 3, notifications: 2,
  catalog: 5, search: 3, favorites: 2, reviews: 3,
  cart: 4, payment: 5, orders: 3, promo: 2,
  blog: 4, gallery: 2, forms: 1,
  crm: 5, analytics: 2, chat: 2, admin: 5,
};

export function calcTotalPrice(solutionName: string | null, moduleIds: string[]): number {
  const base = solutionName ? (SOLUTION_BASE_PRICES[solutionName] ?? 0) : 0;
  const extra = moduleIds.reduce((sum, id) => sum + (MODULE_PRICES[id] ?? 0), 0);
  return base + extra;
}

export function formatPrice(n: number): string {
  return new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
}

export function estimateTimeline(solutionName: string | null, moduleIds: string[]): string {
  const [minD, maxD] = solutionName ? (SOLUTION_BASE_DAYS[solutionName] ?? [14, 28]) : [14, 28];
  const extra = moduleIds.reduce((sum, id) => sum + (MODULE_DAYS[id] ?? 0), 0);
  const minW = Math.ceil((minD + extra) / 7);
  const maxW = Math.ceil((maxD + extra) / 7);
  return minW === maxW ? `${minW} нед.` : `${minW}–${maxW} нед.`;
}
