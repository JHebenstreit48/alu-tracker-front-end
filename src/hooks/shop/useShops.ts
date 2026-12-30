import { useEffect, useState } from 'react';
import { fetchShops } from '@/api/shop';
import type { Shop } from '@/types/shop';

export function useShops() {
  const [shops, setShops] = useState<Shop[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    fetchShops()
      .then((result) => {
        if (active) setShops(result);
      })
      .catch((err) => {
        console.error('Could not load shops:', err);
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { shops, loading, error };
}