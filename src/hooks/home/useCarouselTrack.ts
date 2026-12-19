import { useCallback, useEffect, useReducer, useRef, type CSSProperties } from 'react';

const SLIDE_MS = 600;

type TrackState = { pos: number; animate: boolean; queued: number | null };
type TrackAction = { type: 'next' | 'prev' | 'snap' | 'flush'; count: number };

const START: TrackState = { pos: 0, animate: true, queued: null };

// pos runs 0..count, where count is the copy of the first car used to wrap forwards.
function reducer(state: TrackState, { type, count }: TrackAction): TrackState {
  if (type === 'next') {
    if (state.pos >= count) return { pos: 0, animate: false, queued: Math.min(1, count - 1) };
    return { pos: state.pos + 1, animate: true, queued: null };
  }
  if (type === 'prev') {
    if (state.pos === 0 || state.pos >= count) return { pos: count, animate: false, queued: count - 1 };
    return { pos: state.pos - 1, animate: true, queued: null };
  }
  if (type === 'snap') return state.pos >= count ? { pos: 0, animate: false, queued: null } : state;
  return state.queued === null ? state : { pos: state.queued, animate: true, queued: null };
}

export function useCarouselTrack(count: number, onRoundEnd: () => void) {
  const [state, dispatch] = useReducer(reducer, START);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const prevPosRef = useRef(0);
  const roundEndRef = useRef(onRoundEnd);

  useEffect(() => {
    roundEndRef.current = onRoundEnd;
  }, [onRoundEnd]);

  const next = useCallback(() => dispatch({ type: 'next', count }), [count]);
  const prev = useCallback(() => dispatch({ type: 'prev', count }), [count]);

  // Two-step moves: jump without animation first, then slide on the following frames.
  useEffect(() => {
    if (state.queued === null) return undefined;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => dispatch({ type: 'flush', count }));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [state.queued, count]);

  // On the copy of the first car: snap back when the slide ends, with a timer as backup.
  useEffect(() => {
    if (state.pos < count || !state.animate) return undefined;
    const el = trackRef.current;
    const snap = () => dispatch({ type: 'snap', count });
    const onEnd = (event: TransitionEvent) => {
      if (event.target === el) snap();
    };
    el?.addEventListener('transitionend', onEnd);
    const fallback = window.setTimeout(snap, SLIDE_MS + 150);
    return () => {
      el?.removeEventListener('transitionend', onEnd);
      window.clearTimeout(fallback);
    };
  }, [state.pos, state.animate, count]);

  // Back on the real first car after a full round: time for a fresh order.
  useEffect(() => {
    if (prevPosRef.current >= count && state.pos === 0) roundEndRef.current();
    prevPosRef.current = state.pos;
  }, [state.pos, count]);

  const style: CSSProperties = {
    transform: `translateX(-${state.pos * 100}%)`,
    transition: state.animate ? `transform ${SLIDE_MS}ms ease-in-out` : 'none',
    display: 'flex',
    width: '100%',
  };

  return { active: state.pos >= count ? 0 : state.pos, next, prev, trackRef, style };
}