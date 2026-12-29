import { useEffect, useState } from 'react';
import { fetchCarNames } from '@/api/events';
import type { CarNames, GameEvent } from '@/types/events';
import { getEventCarKeys, getRewardCarNames } from '@/utils/events';

export function useCarNames(event: GameEvent): CarNames {
  const [fetched, setFetched] = useState<CarNames>({});
  const known = getRewardCarNames(event);
  const missing = getEventCarKeys(event)
    .filter((key) => !known[key])
    .join(',');

  useEffect(() => {
    if (!missing) return;
    let active = true;

    fetchCarNames(missing.split(','))
      .then((names) => {
        if (active) setFetched((prev) => ({ ...prev, ...names }));
      })
      .catch((err) => console.error('Could not load car names:', err));

    return () => {
      active = false;
    };
  }, [missing]);

  return { ...fetched, ...known };
}