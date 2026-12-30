import { NavLink } from 'react-router-dom';

const TABS = [
  { to: '/shop', label: 'Main Shop', end: true },
  { to: '/shop/events', label: 'Event Shops', end: false },
];

export default function ShopTabs() {
  return (
    <nav className="passesTabs" aria-label="Shop types">
      {TABS.map((tab) => (
        <NavLink key={tab.to} to={tab.to} end={tab.end} className="passesTab">
          {tab.label}
        </NavLink>
      ))}
    </nav>
  );
}