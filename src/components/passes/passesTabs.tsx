import { NavLink } from 'react-router-dom';

const TABS = [
  { to: '/passes', label: 'Legend Pass', end: true },
  { to: '/passes/spotlight', label: 'Spotlight', end: false },
  { to: '/passes/bonus', label: 'Bonus', end: false },
];

export default function PassesTabs() {
  return (
    <nav className="passesTabs" aria-label="Pass types">
      {TABS.map((tab) => (
        <NavLink key={tab.to} to={tab.to} end={tab.end} className="passesTab">
          {tab.label}
        </NavLink>
      ))}
    </nav>
  );
}