import { useEffect, useState } from 'react';
import { fetchSeasons } from '@/api/seasons';
import type { Season } from '@/types/seasons';

export function useSeasons() {
  const [seasons, setSeasons] = useState<Season[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    fetchSeasons()
      .then((result) => {
        if (active) setSeasons(result);
      })
      .catch((err) => {
        console.error('Could not load seasons:', err);
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { seasons, loading, error };
}