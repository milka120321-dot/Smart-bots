import { Link } from 'react-router-dom';
import { useAuth } from '../auth';
import { Logo } from '../components/Logo';

function CarArt({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 180 90" fill="none" aria-hidden>
      <path
        d="M18 58 C28 40 48 28 78 26 H118 C142 26 156 38 168 52 V64 H18 Z"
        fill="rgba(255,255,255,0.22)"
      />
      <path d="M34 58 H158" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="48" cy="66" r="11" fill="#12161F" stroke="rgba(255,255,255,0.7)" strokeWidth="3" />
      <circle cx="138" cy="66" r="11" fill="#12161F" stroke="rgba(255,255,255,0.7)" strokeWidth="3" />
      <path d="M70 34 H112 C124 34 132 40 136 48 H66 C68 40 70 34 70 34 Z" fill="rgba(18,22,31,0.35)" />
      <path d="M22 52 H38" stroke="#FFE0B8" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

const shortcuts = [
  { to: '/guides', title: 'Мероприятия', icon: '★' },
  { to: '/services', title: 'Маркет', icon: '◎' },
  { to: '/clubs/general', title: 'Чат', icon: '◈' },
  { to: '/car', title: 'Избранное', icon: '♥' },
];

const quickActions = [
  { to: '/car', title: 'Добавить авто', icon: '▣', tone: 'orange' },
  { to: '/services?cat=parts', title: 'Запчасти', icon: '⚙', tone: 'teal' },
  { to: '/services?cat=fuel', title: 'Топливо', icon: '⛽', tone: 'orange' },
  { to: '/guides', title: 'Напоминания', icon: '🔔', tone: 'violet' },
];

const activity = [
  { title: 'Заправка отмечена', meta: 'Сегодня · 42 л', tone: 'orange', icon: '🔥' },
  { title: 'Запись: замена масла', meta: 'Через 1 600 км', tone: 'teal', icon: '🔧' },
  { title: 'Новая встреча клуба Drift Night', meta: 'Клубы · пятница 21:00', tone: 'violet', icon: '🏆' },
];

export function Home() {
  const { profile } = useAuth();
  const name = profile?.name?.split(' ')[0] || 'Автоэнтузиаст';

  return (
    <div className="page mock-a">
      <header className="mock-header">
        <div className="mock-brand-block">
          <Logo size={34} withWordmark={false} />
          <div>
            <div className="brand">
              <span>V</span>
              <span className="brand-g">G</span>arage
            </div>
            <p className="mock-slogan">Твой гараж. Твои правила.</p>
          </div>
        </div>
        <div className="mock-header-actions">
          <button className="bell" type="button" aria-label="Уведомления">
            🔔
            <i />
          </button>
          <span className="chip location-chip">Москва ▾</span>
        </div>
      </header>

      <section className="greeting">
        <h1>
          Привет, {name}! <span className="wave">🔥</span>
        </h1>
        <p className="muted">Готовы завести мотор?</p>
      </section>

      <section className="feature-stack">
        <Link to="/sos" className="feature-card sos-card mock-sos">
          <div className="mock-sos-copy">
            <span className="feature-kicker">SOS</span>
            <strong>Экстренная помощь</strong>
            <span>На дороге нужна помощь? Мы рядом 24/7</span>
            <span className="feature-btn">Связаться сейчас</span>
          </div>
          <CarArt className="mock-car" />
        </Link>

        <Link to="/clubs" className="feature-card clubs-card mock-clubs">
          <div className="mock-clubs-icon" aria-hidden>
            👥
          </div>
          <div>
            <span className="feature-kicker">Клубы</span>
            <strong>Сообщества по интересам</strong>
            <span>Мероприятия, общение и советы владельцев</span>
          </div>
          <span className="feature-btn ghost">Смотреть клубы →</span>
        </Link>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Быстрые действия</h2>
          </div>
        </div>
        <div className="quick-grid">
          {quickActions.map((item) => (
            <Link key={item.title} to={item.to} className={`quick-tile ${item.tone}`}>
              <span className="quick-icon" aria-hidden>
                {item.icon}
              </span>
              <strong>{item.title}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Активность</h2>
          </div>
        </div>
        <div className="stack">
          {activity.map((item) => (
            <div key={item.title} className="activity-item">
              <div className={`activity-icon ${item.tone}`}>{item.icon}</div>
              <div>
                <strong>{item.title}</strong>
                <span className="muted">{item.meta}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Link to="/guides" className="promo-banner mock-promo">
        <div className="mock-promo-copy">
          <strong>Drift. Speed. Adrenaline.</strong>
          <span>Скорость, свет и движ — смотрите ближайшие события</span>
          <span className="feature-btn">Смотреть события</span>
        </div>
        <div className="mock-promo-glow" aria-hidden />
        <CarArt className="mock-promo-car" />
      </Link>

      <div className="dock-row" aria-label="Быстрые разделы">
        {shortcuts.map((item) => (
          <Link key={item.title} to={item.to} className="dock-item">
            <span aria-hidden>{item.icon}</span>
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
