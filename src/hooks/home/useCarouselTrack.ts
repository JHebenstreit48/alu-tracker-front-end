import { useEffect, useRef, useState, type CSSProperties } from 'react';

const SLIDE_MS = 600;

const afterTwoFrames = (fn: () => void) =>
  requestAnimationFrame(() => requestAnimationFrame(fn));

// Moves the slide track and wraps both ways without sliding past every car.
export function useCarouselTrack(active: number, count: number) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const prevActiveRef = useRef(0);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [txEnabled, setTxEnabled] = useState(true);
  const displayIndexRef = useRef(0);

  useEffect(() => {
    displayIndexRef.current = displayIndex;
  }, [displayIndex]);

  useEffect(() => {
    if (count === 0) return;
    const prev = prevActiveRef.current;
    prevActiveRef.current = active;
    if (prev === count - 1 && active === 0) {
      setDisplayIndex(count);
      return;
    }
    if (count > 1 && prev === 0 && active === count - 1) {
      // Backwards wrap: jump to the copy of the first car, then slide back one.
      setTxEnabled(false);
      setDisplayIndex(count);
      afterTwoFrames(() => {
        setTxEnabled(true);
        setDisplayIndex(count - 1);
      });
      return;
    }
    setDisplayIndex(active);
  }, [active, count]);

  // After sliding onto the copy of the first car, snap back to the real one.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onEnd = (event: TransitionEvent): void => {
      if (event.target !== el || count === 0 || displayIndexRef.current !== count) return;
      setTxEnabled(false);
      setDisplayIndex(0);
      afterTwoFrames(() => setTxEnabled(true));
    };
    el.addEventListener('transitionend', onEnd);
    return () => el.removeEventListener('transitionend', onEnd);
  }, [count]);

  const style: CSSProperties = {
    transform: `translateX(-${displayIndex * 100}%)`,
    transition: txEnabled ? `transform ${SLIDE_MS}ms ease-in-out` : 'none',
    display: 'flex',
    width: '100%',
  };

  return { trackRef, style };
}