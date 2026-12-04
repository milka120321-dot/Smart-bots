import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  companyServiceOptions,
  helperSkillOptions,
  roleLabels,
  useAuth,
  type HelperSkill,
  type UserRole,
} from '../auth';
import { Logo } from '../components/Logo';

const roles: { id: UserRole; title: string; desc: string; icon: string }[] = [
  {
    id: 'driver',
    title: 'Автолюбитель',
    desc: 'Нужна помощь, сервисы, документы и подсказки по авто',
    icon: '▣',
  },
  {
    id: 'company',
    title: 'Компания',
    desc: 'СТО, шиномонтаж, мойка, эвакуатор, магазин запчастей',
    icon: '◎',
  },
  {
    id: 'helper',
    title: 'Помощник на дороге',
    desc: 'Могу прикурить, подвезти бензин, помочь с колесом или эвакуацией',
    icon: '!',
  },
];

export function Register() {
  const { profile, saveProfile } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState<UserRole | null>(profile?.role ?? null);
  const [name, setName] = useState(profile?.name ?? '');
  const [phone, setPhone] = useState(profile?.phone ?? '');
  const [city, setCity] = useState(profile?.city ?? 'Алматы');
  const [companyName, setCompanyName] = useState(profile?.companyName ?? '');
  const [services, setServices] = useState<string[]>(profile?.services ?? []);
  const [helperSkills, setHelperSkills] = useState<HelperSkill[]>(profile?.helperSkills ?? []);
  const [error, setError] = useState('');

  const canSubmit = useMemo(() => {
    if (!role || !name.trim() || !phone.trim() || !city.trim()) return false;
    if (role === 'company' && (!companyName.trim() || services.length === 0)) return false;
    if (role === 'helper' && helperSkills.length === 0) return false;
    return true;
  }, [role, name, phone, city, companyName, services, helperSkills]);

  function toggleService(item: string) {
    setServices((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));
  }

  function toggleSkill(item: HelperSkill) {
    setHelperSkills((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!role || !canSubmit) {
      setError('Заполните обязательные поля и выберите роль');
      return;
    }

    saveProfile({
      role,
      name: name.trim(),
      phone: phone.trim(),
      city: city.trim(),
      companyName: role === 'company' ? companyName.trim() : undefined,
      services: role === 'company' ? services : undefined,
      helperSkills: role === 'helper' ? helperSkills : undefined,
    });

    navigate(role === 'driver' ? '/' : '/cabinet');
  }

  return (
    <div className="page">
      <Link to="/" className="back">
        ← На главную
      </Link>
      <Logo size={36} style={{ marginBottom: 18 }} />
      <div className="page-title">
        <h1>{profile ? 'Профиль' : 'Регистрация'}</h1>
        <p className="muted">Выберите, кто вы в VGarage — от этого зависит, что увидите в приложении</p>
      </div>

      <form className="stack" onSubmit={onSubmit}>
        <div className="stack">
          {roles.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`role-card${role === item.id ? ' active' : ''}`}
              onClick={() => setRole(item.id)}
            >
              <div className="icon" aria-hidden>
                {item.icon}
              </div>
              <div className="body">
                <strong>{item.title}</strong>
                <span>{item.desc}</span>
              </div>
            </button>
          ))}
        </div>

        {role && (
          <div className="panel stack">
            <strong>Общие данные · {roleLabels[role]}</strong>
            <label className="field">
              <span>Имя</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Как к вам обращаться" />
            </label>
            <label className="field">
              <span>Телефон</span>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+7 ..." />
            </label>
            <label className="field">
              <span>Город</span>
              <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Город" />
            </label>

            {role === 'company' && (
              <>
                <label className="field">
                  <span>Название компании</span>
                  <input
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Например, DrivePoint СТО"
                  />
                </label>
                <div>
                  <p className="field-label">Чем занимаетесь</p>
                  <div className="choice-grid">
                    {companyServiceOptions.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className={`choice${services.includes(item) ? ' active' : ''}`}
                        onClick={() => toggleService(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {role === 'helper' && (
              <div>
                <p className="field-label">Чем можете помочь</p>
                <div className="stack">
                  {helperSkillOptions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`list-item${helperSkills.includes(item.id) ? ' selected' : ''}`}
                      onClick={() => toggleSkill(item.id)}
                    >
                      <div
                        className="icon"
                        style={{
                          background: helperSkills.includes(item.id)
                            ? 'var(--brand-soft)'
                            : 'var(--bg-soft)',
                          color: helperSkills.includes(item.id) ? 'var(--brand)' : 'var(--muted)',
                        }}
                      >
                        {helperSkills.includes(item.id) ? '✓' : '+'}
                      </div>
                      <div className="body">
                        <strong>{item.title}</strong>
                        <span>{item.desc}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {error && <p className="form-error">{error}</p>}

        <button className="btn btn-primary" type="submit" disabled={!canSubmit}>
          {profile ? 'Сохранить' : 'Зарегистрироваться'}
        </button>
        <p className="empty-note">Это демо-регистрация на устройстве. Позже подключим настоящий вход по телефону.</p>
      </form>
    </div>
  );
}
