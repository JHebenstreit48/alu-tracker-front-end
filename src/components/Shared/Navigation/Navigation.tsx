import { useLocation, useNavigate } from 'react-router-dom';

interface INavigationButtons {
  label: string;
  onClick: () => void;
  isActive: boolean;
}

interface INavigation {
  isOpen: boolean;
}

const NavigationButtons = ({ label, onClick, isActive }: INavigationButtons) => {
  return (
    <button
      onClick={onClick}
      type="button"
      className={`btn btn-primary btn-lg ${isActive ? 'is-active' : ''}`}
      aria-current={isActive ? 'page' : undefined}
    >
      {label}
    </button>
  );
};

export default function Navigation({ isOpen }: INavigation) {
  const navigate = useNavigate();
  const currentPath = useLocation().pathname;

  const links = [
    { label: 'Cars', location: '/cars', go: () => navigate('/cars') },
    { label: 'Garage Levels', location: '/garagelevels', go: () => navigate('/garagelevels') },
    { label: 'Legend Store', location: '/legendstoreprices', go: () => navigate('/legendstoreprices') },
    { label: 'Car Lab', location: '/car-lab', go: () => navigate('/car-lab') },
    { label: 'Brands', location: '/brands', go: () => navigate('/brands') },
    { label: 'Events', location: '/events', go: () => navigate('/events') },
    { label: 'Seasons', location: '/seasons', go: () => navigate('/seasons') },
    { label: 'Passes', location: '/passes', go: () => navigate('/passes') },
    { label: 'Shop', location: '/shop', go: () => navigate('/shop') },
  ];

  const isActive = (loc: string) =>
    loc === '/' ? currentPath === '/' : currentPath === loc || currentPath.startsWith(loc + '/');

  return (
    <nav className={`NavigationWrapper ${isOpen ? 'open' : ''}`} aria-label="Primary">
      <ul id="main-nav" className="nav-css">
        {links.map((link) => (
          <li key={link.label}>
            <NavigationButtons
              label={link.label}
              onClick={link.go}
              isActive={isActive(link.location)}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}