import { carProfile } from '../data';

export function Car() {
  return (
    <div className="page">
      <div className="page-title">
        <h1>Моё авто</h1>
        <p className="muted">Паспорт машины, документы и напоминания</p>
      </div>

      <div className="car-card">
        <span className="chip ok">Активно</span>
        <h2 style={{ marginTop: 12 }}>{carProfile.name}</h2>
        <p className="muted">
          {carProfile.plate} · {carProfile.year}
        </p>
        <div className="stats">
          <div className="stat">
            <strong>{carProfile.mileage}</strong>
            <span>Пробег</span>
          </div>
          <div className="stat">
            <strong>{carProfile.fuel}</strong>
            <span>Топливо</span>
          </div>
          <div className="stat">
            <strong>ТО</strong>
            <span>{carProfile.nextService}</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Документы</h2>
            <p>Всё важное по машине в одном месте</p>
          </div>
        </div>
        <div className="list">
          {carProfile.docs.map((doc) => (
            <div className="list-item" key={doc.title}>
              <div
                className="icon"
                style={{
                  background: doc.ok ? 'rgba(95, 208, 165, 0.12)' : 'var(--brand-soft)',
                  color: doc.ok ? 'var(--ok)' : 'var(--brand)',
                }}
              >
                {doc.ok ? '✓' : '!'}
              </div>
              <div className="body">
                <strong>{doc.title}</strong>
                <span>{doc.status}</span>
              </div>
              <span className={`chip ${doc.ok ? 'ok' : 'warn'}`}>{doc.ok ? 'Ок' : 'Скоро'}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="panel stack">
          <strong>Скоро в VGarage</strong>
          <p className="muted">
            История расходов, напоминания о страховке, запись на ТО и хранение фото повреждений.
          </p>
          <button className="btn btn-ghost" type="button">
            Добавить второе авто
          </button>
        </div>
      </section>
    </div>
  );
}
