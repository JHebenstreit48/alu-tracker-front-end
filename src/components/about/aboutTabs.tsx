import { NavLink } from 'react-router-dom';

const TABS = [
  { to: '/about', label: 'The Site', end: true },
  { to: '/about/community', label: 'Community', end: false },
  { to: '/about/game', label: 'The Game', end: false },
  { to: '/about/sources', label: 'Sources', end: false },
];

export default function AboutTabs() {
  return (
    <nav className="aboutTabs" aria-label="About sections">
      {TABS.map((tab) => (
        <NavLink key={tab.to} to={tab.to} end={tab.end} className="aboutTab">
          {tab.label}
        </NavLink>
      ))}
    </nav>
  );
}