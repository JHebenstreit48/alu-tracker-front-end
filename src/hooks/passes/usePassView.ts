import { useSyncExternalStore } from 'react';
import { useSearchParams } from 'react-router-dom';

export type PassView = 'track' | 'list';

const phone = window.matchMedia(
  '(max-width: 600px), (max-width: 1000px) and (max-height: 500px)'
);

function onRotate(update: () => void) {
  phone.addEventListener('change', update);
  return () => phone.removeEventListener('change', update);
}

export function usePassView() {
  const [params, setParams] = useSearchParams();
  const isListOnly = useSyncExternalStore(onRotate, () => phone.matches);
  const view: PassView = isListOnly || params.get('view') === 'list' ? 'list' : 'track';

  const setView = (nextView: PassView) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set('view', nextView);
        return next;
      },
      { replace: true }
    );
  };

  return { view, setView, isListOnly };
}