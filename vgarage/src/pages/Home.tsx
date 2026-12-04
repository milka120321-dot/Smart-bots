import { Link } from 'react-router-dom';
import { roleLabels, useAuth } from '../auth';
import { Logo } from '../components/Logo';
import { hubModules } from '../data';

export function Home() {
  const { profile } = useAuth();

  return (
    <div className="page">
      <div
        style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <Logo size={30} />
        <Link to={profile ? '/cabinet' : '/register'} className="chip">
          {profile ? roleLabels[profile.role] : 'Войти'}
        </Link>
      </div>

      <section className="hero" aria-label="VGarage">
        <Logo size={56} withWordmark={false} className="hero-logo" />
        <div className="hero-brand">
          <span>V</span>
          <span className="brand-g">G</span>arage
        </div>
        <p>
          Единое приложение для авто: водители, компании и помощники на дороге — прикурить, бензин, эвакуатор и
          сервисы в одном месте.
        </p>
        {!profile && (
          <Link to="/register" className="btn btn-primary" style={{ marginTop: 16, alignSelf: 'flex-start' }}>
            Зарегистрироваться
          </Link>
        )}
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Три стороны сервиса</h2>
            <p>Автолюбители · компании · те, кто может помочь рядом</p>
          </div>
        </div>
        <div className="stack">
          <Link to="/register" className="list-item">
            <div className="icon" style={{ background: 'var(--brand-soft)', color: 'var(--brand)' }}>
              ▣
            </div>
            <div className="body">
              <strong>Автолюбитель</strong>
              <span>Нужна помощь, СТО, документы, подсказки</span>
            </div>
          </Link>
          <Link to="/register" className="list-item">
            <div className="icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
              ◎
            </div>
            <div className="body">
              <strong>Компания</strong>
              <span>СТО, шины, мойка, эвакуатор, запчасти</span>
            </div>
          </Link>
          <Link to="/register" className="list-item">
            <div className="icon" style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}>
              !
            </div>
            <div className="body">
              <strong>Помощник на дороге</strong>
              <span>Прикурить, бензин, колесо, вскрыть авто</span>
            </div>
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Всё для авто</h2>
            <p>Один вход — все задачи на дороге и вокруг машины</p>
          </div>
        </div>

        <div className="grid-2">
          {hubModules.map((mod) => (
            <Link key={mod.id} to={mod.to} className={`tile ${mod.tone}`}>
              <div className="icon" aria-hidden>
                {mod.icon}
              </div>
              <div>
                <strong>{mod.title}</strong>
                <span>{mod.desc}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Сейчас полезно</h2>
            <p>Быстрые действия без поиска по меню</p>
          </div>
        </div>
        <div className="stack">
          <Link to="/sos" className="list-item">
            <div className="icon" style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}>
              !
            </div>
            <div className="body">
              <strong>Нужна помощь на дороге</strong>
              <span>Выберите ситуацию — получите шаги</span>
            </div>
          </Link>
          <Link to="/services" className="list-item">
            <div className="icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
              ◎
            </div>
            <div className="body">
              <strong>Найти СТО / шины / АЗС</strong>
              <span>Сервисы рядом с вами</span>
            </div>
          </Link>
          <Link to="/car" className="list-item">
            <div className="icon" style={{ background: 'var(--brand-soft)', color: 'var(--brand)' }}>
              ▣
            </div>
            <div className="body">
              <strong>Документы и ТО</strong>
              <span>Страховка, пробег, напоминания</span>
            </div>
          </Link>
          <Link to="/clubs" className="list-item">
            <div className="icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
              ◈
            </div>
            <div className="body">
              <strong>Клубы и форум</strong>
              <span>Общий чат и клубы по маркам авто</span>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
