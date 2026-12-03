import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type UserRole = 'driver' | 'company' | 'helper';

export type HelperSkill = 'jumpstart' | 'fuel' | 'tow' | 'tire' | 'lockout' | 'mechanic';

export type Profile = {
  role: UserRole;
  name: string;
  phone: string;
  city: string;
  companyName?: string;
  services?: string[];
  helperSkills?: HelperSkill[];
};

const STORAGE_KEY = 'vgarage-profile';

type AuthContextValue = {
  profile: Profile | null;
  saveProfile: (profile: Profile) => void;
  clearProfile: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function readProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Profile;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(() =>
    typeof window === 'undefined' ? null : readProfile(),
  );

  useEffect(() => {
    setProfile(readProfile());
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      profile,
      saveProfile: (next) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setProfile(next);
      },
      clearProfile: () => {
        localStorage.removeItem(STORAGE_KEY);
        setProfile(null);
      },
    }),
    [profile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

export const roleLabels: Record<UserRole, string> = {
  driver: 'Автолюбитель',
  company: 'Компания',
  helper: 'Помощник на дороге',
};

export const helperSkillOptions: { id: HelperSkill; title: string; desc: string }[] = [
  { id: 'jumpstart', title: 'Прикурить', desc: 'Запуск севшего аккумулятора' },
  { id: 'fuel', title: 'Подвезти бензин', desc: 'Довезти топливо до места' },
  { id: 'tow', title: 'Эвакуатор', desc: 'Отбуксировать или подать эвакуатор' },
  { id: 'tire', title: 'Колесо / шины', desc: 'Запасное колесо, подкачка, выезд' },
  { id: 'lockout', title: 'Открыть авто', desc: 'Если ключи внутри / потеряны' },
  { id: 'mechanic', title: 'Мелкий ремонт', desc: 'Помощь на месте' },
];

export const companyServiceOptions = [
  'СТО',
  'Шиномонтаж',
  'Эвакуатор',
  'Мойка',
  'Запчасти',
  'Страхование',
  'Автосервис 24/7',
];
