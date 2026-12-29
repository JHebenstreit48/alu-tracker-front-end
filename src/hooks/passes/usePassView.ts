import { useSearchParams } from 'react-router-dom';

export type PassView = 'track' | 'list';

export function usePassView() {
  const [params, setParams] = useSearchParams();
  const view: PassView = params.get('view') === 'list' ? 'list' : 'track';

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

  return { view, setView };
}