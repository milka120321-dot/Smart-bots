import { Link } from 'react-router-dom';
import { roleLabels, useAuth } from '../auth';
import { Logo } from '../components/Logo';

const quickActions = [
  { to: '/car', title: 'Добавить авто', icon: '▣', tone: 'orange' },
  { to: '/services?cat=parts', title: 'Запчасти', icon: '⚙', tone: 'teal' },
  { to: '/services?cat=fuel', title: 'Топливо', icon: '◇', tone: 'orange' },
  { to: '/guides', title: 'Напоминания', icon: '◉', tone: 'violet' },
];

const activity = [
  { title: 'Заправка отмечена', meta: 'Сегодня · 42 л', tone: 'orange', icon: '◆' },
  { title: 'Пора к замене масла', meta: 'Через 1 600 км', tone: 'teal', icon: '⚒' },
  { title: 'Встреча клуба Drift Night', meta: 'Клубы · пятница', tone: 'violet', icon: '★' },
];

export function Home() {
  const { profile } = useAuth();
  const name = profile?.name?.split(' ')[0] || 'Автоэнтузиаст';

  return (
    <div className="page style-a">
      <div className="top-row">
        <Logo size={30} />
        <div className="top-actions">
          <span className="chip location-chip">Алматы</span>
          <Link to={profile ? '/cabinet' : '/register'} className="chip">
            {profile ? roleLabels[profile.role] : 'Войти'}
          </Link>
        </div>
      </div>

      <section className="greeting">
        <p className="eyebrow">VGarage · твой гараж, твои правила</p>
        <h1>
          Привет, {name}!
        </h1>
        <p className="muted">Готовы завести мотор? Помощь, клубы и сервисы уже здесь.</p>
      </section>

      <section className="feature-stack">
        <Link to="/sos" className="feature-card sos-card">
          <div>
            <span className="feature-kicker">SOS</span>
            <strong>Помощь на дороге</strong>
            <span>ДТП, колесо, аккумулятор — шаги и вызов рядом</span>
          </div>
          <span className="feature-btn">Связаться</span>
        </Link>

        <Link to="/clubs" className="feature-card clubs-card">
          <div>
            <span className="feature-kicker">Клубы</span>
            <strong>Сообщества по интересам</strong>
            <span>Общий чат и клубы по маркам: Elantra, Camry, K5…</span>
          </div>
          <span className="feature-btn ghost">Смотреть клубы</span>
        </Link>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Быстрые действия</h2>
            <p>Яркие ярлыки под частые задачи</p>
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
            <p>Живая лента вокруг авто</p>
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

      <Link to="/clubs/hyundai-elantra-2024" className="promo-banner">
        <div>
          <strong>Drift. Speed. Adrenaline.</strong>
          <span>Загляните в клубные обсуждения и советы владельцев</span>
        </div>
        <span className="feature-btn">К клубам</span>
      </Link>
    </div>
  );
}
