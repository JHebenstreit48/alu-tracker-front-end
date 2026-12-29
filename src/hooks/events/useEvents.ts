import { useEffect, useState } from 'react';
import { fetchEvents } from '@/api/events';
import type { GameEvent } from '@/types/events';

export function useEvents() {
  const [events, setEvents] = useState<GameEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    fetchEvents()
      .then((result) => {
        if (active) setEvents(result);
      })
      .catch((err) => {
        console.error('Could not load events:', err);
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { events, loading, error };
}