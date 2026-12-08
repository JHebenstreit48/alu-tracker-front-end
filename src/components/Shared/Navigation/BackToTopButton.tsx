import { useEffect, useState } from 'react';
import '@/scss/shared/backToTop.scss';

/** Small round ↑ button; appears after scrolling down, lifts above the footer at the bottom. */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [atBottom, setAtBottom] = useState(false);

  const scrollToTop = () => {
    // Force instant even if a global "smooth" is set in CSS
    const root = (document.scrollingElement || document.documentElement) as HTMLElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo({ top: 0, left: 0 });
    root.style.scrollBehavior = prev;
  };

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const doc = document.documentElement;
        const body = document.body;
        const scrollY = window.scrollY || doc.scrollTop;
        const viewport = window.innerHeight || doc.clientHeight;
        const docHeight = Math.max(
          body.scrollHeight,
          doc.scrollHeight,
          body.offsetHeight,
          doc.offsetHeight,
          body.clientHeight,
          doc.clientHeight
        );
        const BUFFER = 6; // px; lift the button when within this of the bottom

        setVisible(scrollY > viewport * 0.8);
        setAtBottom(scrollY + viewport >= docHeight - BUFFER);
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll(); // initialize

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const wrapperClass = [
    'BackToTop',
    visible ? 'is-visible' : '',
    atBottom ? 'at-bottom' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClass}>
      <button
        type="button"
        className="back-to-top-button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        tabIndex={visible ? 0 : -1}
      >
        <span aria-hidden="true">↑</span>
      </button>
    </div>
  );
}