import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Shared/Navigation/Navigation';
import AuthButtons from '@/components/SignupLogin/UI/AuthButtons';
import { useCloseOnOutsideTap } from '@/hooks/shared/useCloseOnOutsideTap';

interface HeaderProps {
  className?: string;
  siteName?: string;
  mobileSiteName?: string;
}

export default function Header({
  className,
  siteName,
  mobileSiteName,
}: HeaderProps) {
  const headerRef = useRef<HTMLElement | null>(null);

  /* ---------- Mobile detection ---------- */

  const [isMobile, setIsMobile] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 768px)');
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  /* ---------- Close the menu when tapping outside it ---------- */

  const closeNav = useCallback(() => setIsNavOpen(false), []);
  useCloseOnOutsideTap(isNavOpen, closeNav, '.NavigationWrapper, .Hamburger');

  /* ---------- Site Name ---------- */

  const resolvedSiteName =
    siteName ??
    (isMobile ? mobileSiteName ?? 'AL Tracker' : 'Asphalt Legends Tracker');

  return (
    <header
      className={`Header ${className || ''}`}
      role="banner"
      ref={headerRef}
    >
      {/* BACKDROP: dims the page while the menu is open */}
      {isNavOpen && <div className="NavBackdrop" aria-hidden="true" onClick={closeNav} />}

      <div className="Header__inner">

        {/* LEFT */}
        <div className="Header__site">
          <Link to="/" className="SiteTitle" aria-label="Go to home page">
            <img
              src="/favicon/ALTracker.webp"
              alt="Asphalt Legends Tracker logo"
              className="SiteLogo"
            />
            <span className="SiteName">{resolvedSiteName}</span>
          </Link>
        </div>

        {/* MENU BUTTON (phones only; hidden by CSS elsewhere) */}
        <button
          className="Hamburger"
          aria-label={isNavOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isNavOpen}
          aria-controls="main-nav"
          onClick={() => setIsNavOpen((o) => !o)}
          type="button"
        >
          <span className="Hamburger__icon" aria-hidden="true">{isNavOpen ? '✕' : '☰'}</span>
          <span className="Hamburger__label" aria-hidden="true">{isNavOpen ? 'Close' : 'Menu'}</span>
        </button>

        {/* CENTER */}
        <div className="Header__nav">
          <Navigation isOpen={isNavOpen} />
        </div>

        {/* RIGHT */}
        <div className="Header__auth">
          <AuthButtons />
        </div>

      </div>
    </header>
  );
}