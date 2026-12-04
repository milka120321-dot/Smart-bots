import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { clubs } from '../data';

export function Clubs() {
  const [query, setQuery] = useState('');
  const general = clubs.find((club) => club.general);
  const modelClubs = useMemo(() => {
    const list = clubs.filter((club) => !club.general);
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (club) =>
        club.title.toLowerCase().includes(q) ||
        club.brand?.toLowerCase().includes(q) ||
        club.model?.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="page">
      <div className="page-title">
        <h1>Клубы</h1>
        <p className="muted">Общий форум и клубы по маркам и моделям — советы как в автоклубах</p>
      </div>

      {general && (
        <Link to={`/clubs/${general.id}`} className="club-hero">
          <div className="club-hero-top">
            <span className="chip ok">Общий чат</span>
            <span className="muted">{general.members} участников</span>
          </div>
          <strong>{general.title}</strong>
          <span>{general.subtitle}</span>
          <span className="club-hero-cta">Открыть форум →</span>
        </Link>
      )}

      <section className="section">
        <div className="section-head">
          <div>
            <h2>По марке и модели</h2>
            <p>Например: Hyundai Elantra 2024</p>
          </div>
        </div>

        <label className="field" style={{ marginBottom: 12 }}>
          <span>Поиск клуба</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Hyundai, Camry, K5..."
          />
        </label>

        <div className="stack">
          {modelClubs.map((club) => (
            <Link key={club.id} to={`/clubs/${club.id}`} className="club-card">
              <div className="club-badge" style={{ background: `${club.color}22`, color: club.color }}>
                {(club.brand ?? 'VG').slice(0, 2).toUpperCase()}
              </div>
              <div className="body">
                <strong>{club.title}</strong>
                <span>
                  {club.members} участников · {club.postsCount} постов
                </span>
              </div>
            </Link>
          ))}
          {modelClubs.length === 0 && (
            <div className="panel">
              <strong>Клуб не найден</strong>
              <p className="muted" style={{ marginTop: 8 }}>
                Можно создать новый клуб по своей марке и модели — скоро добавим кнопку.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
