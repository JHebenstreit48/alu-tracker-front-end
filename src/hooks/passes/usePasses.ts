import { useEffect, useState } from 'react';
import { fetchPasses } from '@/api/passes/fetchPasses';
import type { Pass, PassType } from '@/types/passes';

export function usePasses(passType: PassType) {
  const [passes, setPasses] = useState<Pass[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);

    fetchPasses(passType)
      .then((result) => {
        if (active) setPasses(result);
      })
      .catch((err) => {
        console.error('Could not load passes:', err);
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [passType]);

  return { passes, loading, error };
}