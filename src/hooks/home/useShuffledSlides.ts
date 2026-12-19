import { useCallback, useState } from 'react';
import { shuffleAfterFirst } from '@/utils/shared/shuffle';

export function useShuffledSlides<T>(items: readonly T[]) {
  const [slides, setSlides] = useState<T[]>(() => shuffleAfterFirst(items));
  const reshuffle = useCallback(() => setSlides(shuffleAfterFirst(items)), [items]);
  return { slides, reshuffle };
}