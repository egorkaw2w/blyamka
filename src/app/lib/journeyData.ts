export interface JourneyNode {
  id: string;
  icon: string;
  label: string;
}

export interface JourneyPath {
  label: string;
  color: string;
  nodes: JourneyNode[];
}

/**
 * Generates client journey paths based on the selected solution and module IDs.
 * Each path represents a realistic user scenario on the resulting website.
 */
export function getClientJourneys(
  solutionName: string | null,
  moduleIds: string[]
): JourneyPath[] {
  const has = (id: string) => moduleIds.includes(id);
  const sol = solutionName ?? '';

  const isShop    = sol.includes('магазин') || sol.includes('каталог') || sol.includes('оплатой');
  const isFunnel  = sol.includes('воронка') || sol.includes('Воронка') || sol.includes('воронк');
  const isB2B     = sol.includes('B2B') || sol.includes('Имижд') || sol.includes('визитка');
  const isMedia   = sol.includes('блог') || sol.includes('Медиа') || sol.includes('платформ');
  const isService = sol.includes('сервис') || sol.includes('инструмент') || sol.includes('портал');

  const paths: JourneyPath[] = [];

  /* ── E-commerce: buyer path ────────────────────────────────── */
  if (isShop || has('catalog') || has('cart') || has('payment')) {
    const nodes: JourneyNode[] = [
      { id: 'home',    icon: '🏠', label: 'Главная' },
      { id: 'catalog', icon: '📦', label: 'Каталог' },
    ];
    if (has('search'))    nodes.push({ id: 'search',  icon: '🔍', label: 'Поиск' });
    nodes.push(            { id: 'product', icon: '🏷️', label: 'Карточка' });
    if (has('reviews'))   nodes.push({ id: 'reviews', icon: '⭐', label: 'Отзывы' });
    if (has('favorites')) nodes.push({ id: 'fav',     icon: '❤️', label: 'Избранное' });
    if (has('cart'))      nodes.push({ id: 'cart',    icon: '🛒', label: 'Корзина' });
    if (has('promo'))     nodes.push({ id: 'promo',   icon: '🏷️', label: 'Промокод' });
    if (has('payment'))   nodes.push({ id: 'pay',     icon: '💳', label: 'Оплата' });
    if (has('orders'))    nodes.push({ id: 'done',    icon: '✅', label: 'Заказ оформлен' });
    paths.push({ label: '🛍️ Путь покупателя', color: '#7c6fff', nodes });
  }

  /* ── Auth / personal account ───────────────────────────────── */
  if (has('auth') || has('profile') || has('orders') || has('notifications')) {
    const nodes: JourneyNode[] = [
      { id: 'home',  icon: '🏠', label: 'Главная' },
      { id: 'reg',   icon: '📝', label: 'Регистрация' },
      { id: 'login', icon: '🔐', label: 'Вход' },
    ];
    if (has('profile'))       nodes.push({ id: 'profile', icon: '👤', label: 'Профиль' });
    if (has('orders'))        nodes.push({ id: 'orders',  icon: '📋', label: 'Мои заказы' });
    if (has('notifications')) nodes.push({ id: 'notif',   icon: '🔔', label: 'Уведомления' });
    paths.push({ label: '👤 Личный кабинет', color: '#a090ff', nodes });
  }

  /* ── Blog / media content path ─────────────────────────────── */
  if (has('blog') || isMedia) {
    const nodes: JourneyNode[] = [
      { id: 'home',    icon: '🏠', label: 'Главная' },
      { id: 'blog',    icon: '📝', label: 'Блог' },
    ];
    if (has('search'))    nodes.push({ id: 'search',  icon: '🔍', label: 'Поиск' });
    nodes.push(            { id: 'article', icon: '📄', label: 'Статья' });
    if (has('gallery'))   nodes.push({ id: 'gallery', icon: '🖼️', label: 'Галерея' });
    if (has('favorites')) nodes.push({ id: 'save',    icon: '❤️', label: 'Сохранить' });
    paths.push({ label: '📰 Контентный путь', color: '#5040bb', nodes });
  }

  /* ── Funnel / lead generation ──────────────────────────────── */
  if (isFunnel || (has('forms') && !isShop && !has('catalog'))) {
    const nodes: JourneyNode[] = [
      { id: 'home',  icon: '🏠', label: 'Главная' },
      { id: 'offer', icon: '🎯', label: 'Оффер' },
    ];
    if (has('forms'))         nodes.push({ id: 'form',    icon: '📩', label: 'Заявка' });
    if (has('notifications')) nodes.push({ id: 'confirm', icon: '✉️', label: 'Письмо' });
    if (has('crm'))           nodes.push({ id: 'crm',     icon: '🔗', label: 'CRM → Менеджер' });
    if (has('analytics'))     nodes.push({ id: 'retarget',icon: '📊', label: 'Ретаргетинг' });
    paths.push({ label: '🎯 Воронка продаж', color: '#c040ff', nodes });
  }

  /* ── B2B / brand site ──────────────────────────────────────── */
  if (isB2B && paths.filter(p => p.label.includes('клиент')).length === 0) {
    const nodes: JourneyNode[] = [
      { id: 'home',     icon: '🏠', label: 'Главная' },
      { id: 'about',    icon: '🏢', label: 'О компании' },
      { id: 'services', icon: '⚙️', label: 'Услуги' },
    ];
    if (has('blog') || has('gallery')) nodes.push({ id: 'cases', icon: '🗂️', label: 'Кейсы' });
    if (has('forms')) nodes.push({ id: 'contact', icon: '📩', label: 'Заявка' });
    if (has('crm'))   nodes.push({ id: 'crm',     icon: '🔗', label: 'CRM' });
    paths.push({ label: '🤝 Путь клиента', color: '#00b0ff', nodes });
  }

  /* ── Service / internal tool ───────────────────────────────── */
  if (isService || (has('admin') && paths.length === 0)) {
    const nodes: JourneyNode[] = [
      { id: 'home', icon: '🏠', label: 'Главная' },
    ];
    if (has('auth'))      nodes.push({ id: 'login',     icon: '🔐', label: 'Вход' });
    nodes.push(            { id: 'dashboard', icon: '📊', label: 'Дашборд' });
    if (has('analytics')) nodes.push({ id: 'stats',   icon: '📈', label: 'Аналитика' });
    if (has('admin'))     nodes.push({ id: 'admin',   icon: '🗂️', label: 'Управление' });
    paths.push({ label: '⚙️ Рабочий сценарий', color: '#4a3daa', nodes });
  }

  /* ── Fallback ───────────────────────────────────────────────── */
  if (paths.length === 0) {
    const nodes: JourneyNode[] = [
      { id: 'home', icon: '🏠', label: 'Главная' },
      { id: 'info', icon: '📄', label: 'О нас' },
    ];
    if (has('forms')) nodes.push({ id: 'contact', icon: '📩', label: 'Контакты' });
    if (has('analytics')) nodes.push({ id: 'ty', icon: '✅', label: 'Спасибо' });
    paths.push({ label: '📍 Основной путь', color: '#7c6fff', nodes });
  }

  return paths;
}
