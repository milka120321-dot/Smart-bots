import { guides } from '../data';

export function Guides() {
  return (
    <div className="page">
      <div className="page-title">
        <h1>Что делать</h1>
        <p className="muted">Короткие гайды: от покупки авто до замены масла</p>
      </div>

      <div className="list">
        {guides.map((guide) => (
          <button key={guide.id} className="list-item" type="button">
            <div className="icon" style={{ background: 'var(--brand-soft)', color: 'var(--brand)' }}>
              ▸
            </div>
            <div className="body">
              <strong>{guide.title}</strong>
              <span>{guide.desc}</span>
            </div>
          </button>
        ))}
      </div>

      <p className="empty-note">Позже сюда добавим штрафы, парковку, подбор запчастей и чат с мастером.</p>
    </div>
  );
}
