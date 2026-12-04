import { Link } from 'react-router-dom';
import { helperSkillOptions, roleLabels, useAuth } from '../auth';

export function Cabinet() {
  const { profile, clearProfile } = useAuth();

  if (!profile) {
    return (
      <div className="page">
        <div className="page-title">
          <h1>Кабинет</h1>
          <p className="muted">Сначала выберите роль и зарегистрируйтесь</p>
        </div>
        <Link to="/register" className="btn btn-primary">
          Перейти к регистрации
        </Link>
      </div>
    );
  }

  const skills =
    profile.helperSkills
      ?.map((id) => helperSkillOptions.find((item) => item.id === id)?.title)
      .filter(Boolean) ?? [];

  return (
    <div className="page">
      <div className="page-title">
        <h1>Кабинет</h1>
        <p className="muted">Ваш профиль в VGarage</p>
      </div>

      <div className="car-card">
        <span className="chip ok">{roleLabels[profile.role]}</span>
        <h2 style={{ marginTop: 12 }}>
          {profile.role === 'company' ? profile.companyName || profile.name : profile.name}
        </h2>
        <p className="muted">
          {profile.phone} · {profile.city}
        </p>

        {profile.role === 'company' && (
          <div className="choice-grid" style={{ marginTop: 16 }}>
            {(profile.services ?? []).map((service) => (
              <span className="choice active" key={service}>
                {service}
              </span>
            ))}
          </div>
        )}

        {profile.role === 'helper' && (
          <div className="choice-grid" style={{ marginTop: 16 }}>
            {skills.map((skill) => (
              <span className="choice active" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      <section className="section stack">
        {profile.role === 'driver' && (
          <div className="panel">
            <strong>Для автолюбителя</strong>
            <p className="muted" style={{ marginTop: 8 }}>
              Вы можете вызывать помощь, искать сервисы и хранить документы авто.
            </p>
          </div>
        )}

        {profile.role === 'company' && (
          <div className="panel">
            <strong>Для компании</strong>
            <p className="muted" style={{ marginTop: 8 }}>
              Вас будут видеть водители в разделе «Рядом». Позже добавим заявки, часы работы и карточку на карте.
            </p>
          </div>
        )}

        {profile.role === 'helper' && (
          <div className="panel">
            <strong>Для помощника</strong>
            <p className="muted" style={{ marginTop: 8 }}>
              Когда рядом нужна помощь — прикурить, бензин, колесо или эвакуатор — водители смогут вас найти.
            </p>
          </div>
        )}

        <Link to="/register" className="btn btn-ghost">
          Изменить профиль
        </Link>
        <button
          className="btn btn-ghost"
          type="button"
          onClick={() => {
            clearProfile();
          }}
        >
          Выйти
        </button>
      </section>
    </div>
  );
}
