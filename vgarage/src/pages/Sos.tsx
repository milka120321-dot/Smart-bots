import { useState } from 'react';
import { Link } from 'react-router-dom';
import { sosCases } from '../data';

export function Sos() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = sosCases.find((item) => item.id === activeId);

  if (active) {
    return (
      <div className="page">
        <button className="back" onClick={() => setActiveId(null)} type="button">
          ← Назад к ситуациям
        </button>
        <div className="page-title">
          <h1>{active.title}</h1>
          <p className="muted">{active.desc}</p>
        </div>

        <div className="panel stack">
          <div className="steps">
            {active.steps.map((step) => (
              <div className="step" key={step}>
                <div>
                  <strong style={{ display: 'block', marginBottom: 4 }}>Шаг</strong>
                  <p className="muted">{step}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/services?cat=tow" className="btn btn-danger">
            Вызвать помощь рядом
          </Link>
          <p className="empty-note">В полной версии здесь будет вызов эвакуатора и связь с оператором.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-title">
        <h1>Помощь на дороге</h1>
        <p className="muted">Выберите, что случилось — покажем понятные шаги</p>
      </div>

      <button className="btn btn-danger" type="button" style={{ marginBottom: 18 }}>
        Экстренный вызов 112
      </button>

      <div className="list">
        {sosCases.map((item) => (
          <button
            key={item.id}
            className="list-item"
            type="button"
            onClick={() => setActiveId(item.id)}
          >
            <div className="icon" style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}>
              SOS
            </div>
            <div className="body">
              <strong>{item.title}</strong>
              <span>{item.desc}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
