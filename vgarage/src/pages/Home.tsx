import { Link } from 'react-router-dom';
import { useAuth } from '../auth';
import { Logo } from '../components/Logo';

const tabs = [
  { to: '/', label: 'Home', end: true },
  { to: '/car', label: 'Гараж', end: false },
  { to: '/services', label: 'Маркет', end: false },
];

const shortcuts = [
  { to: '/guides', title: 'Мероприятия', icon: '📅', tone: 'orange' },
  { to: '/services', title: 'Маркет', icon: '🛍', tone: 'teal' },
  { to: '/clubs/general', title: 'Чат', icon: '💬', tone: 'violet' },
  { to: '/car', title: 'Избранное', icon: '⭐', tone: 'orange' },
];

const quickActions = [
  { to: '/car', title: 'Добавить авто', icon: '🚗', tone: 'orange' },
  { to: '/services?cat=parts', title: 'Запчасти', icon: '⚙', tone: 'teal' },
  { to: '/services?cat=fuel', title: 'Топливо', icon: '⛽', tone: 'deep' },
  { to: '/guides', title: 'Напоминания', icon: '🔔', tone: 'violet' },
];

const activity = [
  {
    title: 'Топливо залито 45 л · 92',
    meta: 'Сегодня',
    time: '14:20',
    tone: 'orange',
    icon: '🔥',
  },
  {
    title: 'Запись: замена масла',
    meta: 'Через 1 600 км',
    time: 'скоро',
    tone: 'teal',
    icon: '🔧',
  },
  {
    title: 'Встреча клуба Drift Night',
    meta: 'Клубы',
    time: 'пт 21:00',
    tone: 'violet',
    icon: '🏆',
  },
];

export function Home() {
  const { profile } = useAuth();
  const name = profile?.name?.split(' ')[0] || 'Автоэнтузиаст';

  return (
    <div className="page mock-a">
      <header className="mock-header">
        <div className="mock-brand-block">
          <Logo size={36} withWordmark={false} />
          <div>
            <div className="brand mock-wordmark">VGarage</div>
            <p className="mock-slogan">Твой гараж. Твои правила.</p>
          </div>
        </div>
        <div className="mock-header-actions">
          <button className="bell" type="button" aria-label="Уведомления">
            <span aria-hidden>🔔</span>
            <i />
          </button>
          <span className="chip location-chip">Москва ▾</span>
        </div>
      </header>

      <section className="greeting">
        <h1>
          Привет, {name}! 🔥
        </h1>
        <p className="muted">Готов завести мотор и отправиться в путь?</p>
      </section>

      <div className="mock-tabs" role="tablist" aria-label="Разделы">
        {tabs.map((tab) => (
          <Link key={tab.label} to={tab.to} className={`mock-tab${tab.end ? ' active' : ''}`}>
            {tab.label}
          </Link>
        ))}
      </div>

      <section className="mock-hero-grid">
        <Link to="/sos" className="feature-card sos-card mock-sos">
          <div className="mock-sos-copy">
            <span className="feature-kicker siren">🚨 SOS</span>
            <strong>SOS</strong>
            <span>Экстренная помощь на дороге 24/7</span>
            <span className="feature-btn light">Связаться сейчас →</span>
          </div>
          <img className="mock-car-bleed" src="/sos-car.jpg" alt="" />
        </Link>

        <Link to="/clubs" className="feature-card clubs-card mock-clubs">
          <div className="mock-clubs-icon" aria-hidden>
            🛡👥
          </div>
          <div>
            <span className="feature-kicker">Клубы</span>
            <strong>Сообщества по интересам</strong>
            <span>Мероприятия, общение и советы владельцев</span>
          </div>
          <span className="feature-btn ghost">Смотреть клубы →</span>
        </Link>
      </section>

      <section className="mock-mid-grid">
        <div>
          <div className="section-head">
            <h2>Быстрые действия</h2>
          </div>
          <div className="quick-grid colored">
            {quickActions.map((item) => (
              <Link key={item.title} to={item.to} className={`quick-tile solid ${item.tone}`}>
                <span className="quick-icon" aria-hidden>
                  {item.icon}
                </span>
                <strong>{item.title}</strong>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="section-head activity-head">
            <h2>Активность</h2>
            <span className="muted">Сегодня ›</span>
          </div>
          <div className="stack">
            {activity.map((item) => (
              <div key={item.title} className="activity-item rich">
                <div className={`activity-icon ${item.tone}`}>{item.icon}</div>
                <div className="body">
                  <strong>{item.title}</strong>
                  <span className="muted">{item.meta}</span>
                </div>
                <span className="activity-time">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Link to="/guides" className="promo-banner mock-promo">
        <img className="mock-promo-img" src="/drift-banner.jpg" alt="" />
        <div className="mock-promo-copy">
          <strong>
            <em>Дрифт.</em> <b>Скорость.</b> <i>Адреналин.</i>
          </strong>
          <span>Скорость, свет и движ — смотрите ближайшие события</span>
          <span className="feature-btn accent">Смотреть события →</span>
        </div>
      </Link>

      <div className="dock-row" aria-label="Быстрые разделы">
        {shortcuts.map((item) => (
          <Link key={item.title} to={item.to} className={`dock-item ${item.tone}`}>
            <span aria-hidden>{item.icon}</span>
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
