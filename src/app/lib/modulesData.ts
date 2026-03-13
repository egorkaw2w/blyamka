import type { SiteModule } from './types';

export const MODULES: SiteModule[] = [
  // Пользователи
  { id: 'auth',          icon: '🔐', name: 'Авторизация',     desc: 'Вход, регистрация, восстановление пароля',              category: 'Пользователи' },
  { id: 'profile',       icon: '👤', name: 'Личный кабинет',  desc: 'Настройки, данные профиля, история действий',           category: 'Пользователи' },
  { id: 'notifications', icon: '🔔', name: 'Уведомления',     desc: 'Email, SMS или push-уведомления',                       category: 'Пользователи' },
  // Каталог
  { id: 'catalog',       icon: '📦', name: 'Каталог',         desc: 'Товары/услуги с фильтрами, сортировкой и карточками',   category: 'Каталог' },
  { id: 'favorites',     icon: '❤️', name: 'Избранное',       desc: 'Сохранение позиций в список желаний',                   category: 'Каталог' },
  { id: 'reviews',       icon: '⭐', name: 'Отзывы',          desc: 'Рейтинги и комментарии — к товарам или услугам',        category: 'Каталог' },
  // Продажи
  { id: 'cart',          icon: '🛒', name: 'Корзина',         desc: 'Добавление товаров и управление заказом',               category: 'Продажи' },
  { id: 'payment',       icon: '💳', name: 'Онлайн-оплата',   desc: 'ЮKassa, Stripe, эквайринг',                            category: 'Продажи' },
  { id: 'orders',        icon: '📋', name: 'Заказы',          desc: 'История и статусы заказов для клиента',                 category: 'Продажи' },
  { id: 'promo',         icon: '🏷️', name: 'Промокоды',       desc: 'Скидки, купоны и акции',                               category: 'Продажи' },
  // Контент
  { id: 'blog',          icon: '📝', name: 'Блог',            desc: 'Статьи, новости, категории и теги',                     category: 'Контент' },
  { id: 'gallery',       icon: '🖼️', name: 'Галерея',         desc: 'Фото и видео материалы',                               category: 'Контент' },
  { id: 'search',        icon: '🔍', name: 'Поиск',           desc: 'Полнотекстовый поиск по статьям, товарам и страницам',  category: 'Контент' },
  { id: 'forms',         icon: '📩', name: 'Форма заявки',    desc: 'Обратная связь, расчёт стоимости',                     category: 'Контент' },
  // Интеграции
  { id: 'crm',           icon: '🔗', name: 'CRM',             desc: 'Синхронизация сделок и клиентов',                       category: 'Интеграции' },
  { id: 'analytics',     icon: '📊', name: 'Аналитика',       desc: 'Яндекс.Метрика, GA4, дашборд',                         category: 'Интеграции' },
  { id: 'chat',          icon: '💬', name: 'Онлайн-чат',      desc: 'Поддержка клиентов в реальном времени',                 category: 'Интеграции' },
  { id: 'admin',         icon: '🗂️', name: 'Админ-панель',    desc: 'Управление контентом без разработчика',                 category: 'Интеграции' },
];

export const MODULE_CATEGORIES = ['Пользователи', 'Каталог', 'Продажи', 'Контент', 'Интеграции'];

/**
 * Статические зависимости — не зависят от типа сайта.
 */
export const MODULE_DEPS: Record<string, string[]> = {
  payment:       ['cart', 'orders'],  // оплата → корзина + история заказов
  cart:          ['catalog'],         // корзина → есть из чего выбирать
  orders:        ['auth'],            // история заказов → нужна идентификация
  notifications: ['auth'],            // уведомления → кому отправлять
  profile:       ['auth'],            // кабинет → надстройка над авторизацией
  promo:         ['cart'],            // промокод → применяется в корзине
};

/**
 * Контекстуальные зависимости — вычисляются на основе allowedIds (типа сайта).
 *
 * search:
 *   - магазин/каталог  → нужен catalog (ищем товары)
 *   - медиа/блог       → нужен blog (ищем статьи)
 *   - всё остальное    → нет зависимостей (поиск по страницам)
 *
 * reviews:
 *   - есть catalog     → нужен catalog + auth (отзывы на товары)
 *   - нет catalog      → только auth (отзывы об услугах/компании)
 *
 * favorites:
 *   - есть catalog     → нужен catalog + auth (вишлист товаров)
 *   - есть blog        → нужен blog + auth (закладки на статьи)
 *   - ничего нет       → только auth (сохранённые страницы)
 */
function getContextualDeps(id: string, allowedIds: string[] | null): string[] {
  const has = (mod: string) => !allowedIds || allowedIds.includes(mod);

  switch (id) {
    case 'search':
      if (has('catalog')) return ['catalog'];
      if (has('blog'))    return ['blog'];
      return [];

    case 'reviews':
      if (has('catalog')) return ['catalog', 'auth'];
      return ['auth'];

    case 'favorites':
      if (has('catalog')) return ['catalog', 'auth'];
      if (has('blog'))    return ['blog', 'auth'];
      return ['auth'];

    default:
      return MODULE_DEPS[id] ?? [];
  }
}

/** Resolved module names for human-readable "required by" labels. */
export const MODULE_NAME: Record<string, string> = Object.fromEntries(
  MODULES.map((m) => [m.id, m.name])
);

/**
 * Given a list of manually selected module IDs and the list of allowed IDs
 * for the current site type, returns:
 * - `all`: every selected ID including auto-resolved dependencies
 * - `auto`: set of IDs that were added automatically (not manually chosen)
 * - `requiredBy`: map of auto-ID → name of the module that triggered it
 */
export function resolveModuleDeps(
  manualIds: string[],
  allowedIds: string[] | null
): { all: string[]; auto: Set<string>; requiredBy: Map<string, string> } {
  const resolved = new Set(manualIds);
  const requiredBy = new Map<string, string>();

  let changed = true;
  while (changed) {
    changed = false;
    for (const id of [...resolved]) {
      for (const dep of MODULE_DEPS[id] ?? []) {
        if (!resolved.has(dep) && (!allowedIds || allowedIds.includes(dep))) {
          resolved.add(dep);
          if (!requiredBy.has(dep)) {
            requiredBy.set(dep, MODULE_NAME[id] ?? id);
          }
          changed = true;
        }
      }
    }
  }

  const manual = new Set(manualIds);
  const auto = new Set([...resolved].filter((id) => !manual.has(id)));
  return { all: [...resolved], auto, requiredBy };
}

/**
 * Allowed module IDs per site type.
 * Only these modules will be shown on the modules selection screen.
 */
export const MODULES_BY_SITE_TYPE: Record<string, string[]> = {
  'Лендинг с оплатой':    ['payment', 'forms', 'analytics', 'chat'],
  'Мини-каталог':         ['catalog', 'search', 'cart', 'payment', 'orders', 'analytics', 'admin'],
  'Интернет-магазин':     ['auth', 'profile', 'notifications', 'catalog', 'search', 'favorites', 'reviews', 'cart', 'payment', 'orders', 'promo', 'crm', 'analytics', 'chat', 'admin'],
  'Воронка + CRM':        ['forms', 'notifications', 'crm', 'analytics', 'chat'],
  'Лендинг + воронка':    ['forms', 'notifications', 'crm', 'analytics'],
  'B2B-сайт':             ['blog', 'gallery', 'forms', 'crm', 'analytics', 'chat', 'admin'],
  'Корпоративный портал': ['auth', 'profile', 'notifications', 'blog', 'forms', 'crm', 'analytics', 'admin'],
  'Имиджевый сайт':       ['blog', 'gallery', 'forms', 'analytics', 'admin'],
  'Сайт-визитка':         ['forms', 'analytics', 'chat'],
  'Медиа/блог':           ['auth', 'profile', 'notifications', 'blog', 'gallery', 'search', 'analytics', 'admin'],
  'Контент-платформа':    ['auth', 'profile', 'notifications', 'blog', 'gallery', 'search', 'favorites', 'payment', 'orders', 'crm', 'analytics', 'admin'],
  'MVP веб-сервиса':      ['auth', 'profile', 'notifications', 'forms', 'crm', 'analytics', 'admin'],
  'Внутренний инструмент':['auth', 'profile', 'notifications', 'forms', 'analytics', 'admin'],
};
