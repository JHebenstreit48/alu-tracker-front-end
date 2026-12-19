import { useCallback, useEffect, useMemo, useRef, useState, type FocusEvent } from 'react';

type UseCarouselOpts = {
  length: number;
  intervalMs?: number;
  pauseOnHover?: boolean;
};

const TOUCH_RESUME_MS = 6000;

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;

export function useCarousel({ length, intervalMs = 5000, pauseOnHover = true }: UseCarouselOpts) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [userPaused, setUserPaused] = useState(prefersReducedMotion);
  const last = useMemo(() => Math.max(0, length - 1), [length]);
  const touchTimer = useRef<number | undefined>(undefined);

  const pausedRef = useRef(false);
  useEffect(() => {
    pausedRef.current = held || userPaused;
  }, [held, userPaused]);

  // Auto-advance; restarts on tab return so it never fires a backlog of slides.
  useEffect(() => {
    if (length <= 1) return;
    let id: number | undefined;
    const start = () => {
      id = window.setInterval(() => {
        if (pausedRef.current) return;
        setActive((i) => (i >= last ? 0 : i + 1));
      }, Math.max(1200, intervalMs));
    };
    const onVisibilityChange = () => {
      window.clearInterval(id);
      if (document.visibilityState === 'visible') start();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    start();
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [length, last, intervalMs]);

  useEffect(() => () => window.clearTimeout(touchTimer.current), []);

  const prev = useCallback(() => setActive((i) => (i <= 0 ? last : i - 1)), [last]);
  const next = useCallback(() => setActive((i) => (i >= last ? 0 : i + 1)), [last]);

  // Phones have no hover, so a tap holds the current car for a few seconds.
  const holdAfterTouch = () => {
    setHeld(true);
    window.clearTimeout(touchTimer.current);
    touchTimer.current = window.setTimeout(() => setHeld(false), TOUCH_RESUME_MS);
  };

  const pauseProps = pauseOnHover
    ? {
        onMouseEnter: () => setHeld(true),
        onMouseLeave: () => setHeld(false),
        onFocus: () => setHeld(true),
        onBlur: (event: FocusEvent<HTMLElement>) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false);
        },
        onTouchStart: holdAfterTouch,
      }
    : {};

  return {
    active,
    setActive,
    prev,
    next,
    userPaused,
    togglePause: () => setUserPaused((paused) => !paused),
    pauseProps,
  };
}