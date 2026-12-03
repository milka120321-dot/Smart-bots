import { NavLink } from 'react-router-dom';

const items = [
  { to: '/', label: 'Главная', icon: '⌂', end: true },
  { to: '/sos', label: 'SOS', icon: '!', end: false },
  { to: '/services', label: 'Рядом', icon: '◎', end: false },
  { to: '/car', label: 'Авто', icon: '▣', end: false },
  { to: '/guides', label: 'Гайды', icon: '☰', end: false },
];

export function BottomNav() {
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
