import { Link } from 'react-router-dom';
import { hubModules } from '../data';

export function Home() {
  return (
    <div className="page">
      <div className="brand" style={{ marginBottom: 16 }}>
        V<span>Garage</span>
      </div>

      <section className="hero" aria-label="VGarage">
        <div className="hero-brand">
          V<span>Garage</span>
        </div>
        <p>Единое приложение для автомобилиста: помощь, сервисы, документы и подсказки в одном месте.</p>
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
        </div>
      </section>
    </div>
  );
}
