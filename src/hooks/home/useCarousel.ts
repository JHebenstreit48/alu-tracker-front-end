import { useCallback, useEffect, useRef, useState, type FocusEvent } from 'react';

type UseCarouselOpts = {
  count: number;
  onTick: () => void;
  intervalMs?: number;
  pauseOnHover?: boolean;
};

const TOUCH_RESUME_MS = 6000;

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;

export function useCarousel({ count, onTick, intervalMs = 5000, pauseOnHover = true }: UseCarouselOpts) {
  const [userPaused, setUserPaused] = useState(prefersReducedMotion);
  const userPausedRef = useRef(userPaused);
  const heldRef = useRef(false);
  const tickRef = useRef(onTick);
  const intervalRef = useRef<number | undefined>(undefined);
  const touchTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    tickRef.current = onTick;
  }, [onTick]);

  const stop = useCallback(() => window.clearInterval(intervalRef.current), []);

  // Starts a fresh countdown; each tick moves only when nothing is pausing it.
  const start = useCallback(() => {
    window.clearInterval(intervalRef.current);
    if (count <= 1) return;
    intervalRef.current = window.setInterval(() => {
      if (!heldRef.current && !userPausedRef.current) tickRef.current();
    }, Math.max(1200, intervalMs));
  }, [count, intervalMs]);

  // Hidden tab: no timer at all. Back on the tab: a fresh countdown, never a backlog.
  useEffect(() => {
    const onVisibilityChange = () => (document.visibilityState === 'visible' ? start() : stop());
    document.addEventListener('visibilitychange', onVisibilityChange);
    if (document.visibilityState === 'visible') start();
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [start, stop]);

  useEffect(() => () => window.clearTimeout(touchTimer.current), []);

  const togglePause = () => {
    userPausedRef.current = !userPausedRef.current;
    setUserPaused(userPausedRef.current);
    start();
  };

  // Phones have no hover, so a tap holds the current car for a few seconds.
  const holdAfterTouch = () => {
    heldRef.current = true;
    window.clearTimeout(touchTimer.current);
    touchTimer.current = window.setTimeout(() => {
      heldRef.current = false;
    }, TOUCH_RESUME_MS);
  };

  const pauseProps = pauseOnHover
    ? {
        onMouseEnter: () => {
          heldRef.current = true;
        },
        onMouseLeave: () => {
          heldRef.current = false;
        },
        onFocus: () => {
          heldRef.current = true;
        },
        onBlur: (event: FocusEvent<HTMLElement>) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) heldRef.current = false;
        },
        onTouchStart: holdAfterTouch,
      }
    : {};

  return { userPaused, togglePause, restart: start, pauseProps };
}