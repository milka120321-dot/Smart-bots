import { NavLink } from 'react-router-dom';
import { useAuth } from '../auth';

export function BottomNav() {
  const { profile } = useAuth();

  const items = [
    { to: '/', label: 'Главная', icon: '⌂', end: true },
    { to: '/sos', label: 'SOS', icon: '!', end: false },
    { to: '/services', label: 'Рядом', icon: '◎', end: false },
    { to: profile ? '/cabinet' : '/register', label: profile ? 'Кабинет' : 'Вход', icon: '▣', end: false },
    { to: '/guides', label: 'Гайды', icon: '☰', end: false },
  ];

  return (
    <nav className="bottom-nav" aria-label="Навигация">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
        >
          <span className="nav-icon" aria-hidden>
            {item.icon}
          </span>
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
