import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { clubs, type ClubPost } from '../data';

export function ClubRoom() {
  const { clubId } = useParams();
  const club = clubs.find((item) => item.id === clubId);
  const [text, setText] = useState('');
  const [posts, setPosts] = useState<ClubPost[]>(club?.posts ?? []);

  const title = useMemo(() => club?.title ?? 'Клуб', [club]);

  if (!club) {
    return (
      <div className="page">
        <Link to="/clubs" className="back">
          ← К клубам
        </Link>
        <div className="page-title">
          <h1>Клуб не найден</h1>
          <p className="muted">Вернитесь к списку и выберите другой</p>
        </div>
      </div>
    );
  }

  function sendPost() {
    const value = text.trim();
    if (!value) return;
    setPosts((prev) => [
      {
        id: `local-${Date.now()}`,
        author: 'Вы',
        time: 'сейчас',
        tag: 'Обсуждение',
        text: value,
      },
      ...prev,
    ]);
    setText('');
  }

  return (
    <div className="page club-room">
      <Link to="/clubs" className="back">
        ← К клубам
      </Link>

      <div className="club-room-head" style={{ borderColor: `${club.color}55` }}>
        <div className="club-badge" style={{ background: `${club.color}22`, color: club.color }}>
          {club.general ? 'VG' : (club.brand ?? 'CL').slice(0, 2).toUpperCase()}
        </div>
        <div>
          <h1>{title}</h1>
          <p className="muted">
            {club.subtitle} · {club.members} участников
          </p>
        </div>
      </div>

      <div className="filters" style={{ marginTop: 14 }}>
        <span className="filter active">Все</span>
        <span className="filter">Советы</span>
        <span className="filter">Обсуждения</span>
        <span className="filter">Вопросы</span>
      </div>

      <div className="composer">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={club.general ? 'Написать в общий чат...' : 'Поделиться советом по авто...'}
          onKeyDown={(e) => {
            if (e.key === 'Enter') sendPost();
          }}
        />
        <button className="btn btn-primary" type="button" onClick={sendPost}>
          Отправить
        </button>
      </div>

      <div className="stack" style={{ marginTop: 14 }}>
        {posts.map((post) => (
          <article key={post.id} className="post-card">
            <div className="post-meta">
              <strong>{post.author}</strong>
              <span className="muted">{post.time}</span>
              {post.tag && <span className="chip">{post.tag}</span>}
            </div>
            <p>{post.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
