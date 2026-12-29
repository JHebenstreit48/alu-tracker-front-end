import { useSearchParams } from 'react-router-dom';
import type { GameEvent } from '@/types/events';

export function useEventType(events: GameEvent[]) {
  const [params, setParams] = useSearchParams();

  const types = [...new Set(events.map((event) => event.eventType))].sort();
  const requested = params.get('type') ?? '';
  const type = types.includes(requested) ? requested : '';
  const filtered = type ? events.filter((event) => event.eventType === type) : events;

  const setType = (nextType: string) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete('id');
        if (nextType) next.set('type', nextType);
        else next.delete('type');
        return next;
      },
      { replace: true }
    );
  };

  return { type, types, filtered, setType };
}