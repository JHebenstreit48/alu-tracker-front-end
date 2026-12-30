import { doc, getDoc } from 'firebase/firestore';
import { dbTracker } from '@/Firebase/client';
import type { CarNames } from '@/types/events';

export async function fetchCarNames(keys: string[]): Promise<CarNames> {
  const snaps = await Promise.all(keys.map((key) => getDoc(doc(dbTracker, 'cars', key))));
  const names: CarNames = {};

  snaps.forEach((snap, index) => {
    const car = snap.data() as { brand?: string; model?: string } | undefined;
    if (car?.brand && car.model) names[keys[index]] = `${car.brand} ${car.model}`;
  });

  return names;
}