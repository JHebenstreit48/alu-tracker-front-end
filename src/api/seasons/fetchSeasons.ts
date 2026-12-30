import { collection, getDocs } from 'firebase/firestore';
import { dbTracker } from '@/Firebase/client';
import type { Season } from '@/types/seasons';

function getSortKey(season: Season): string {
  return season.start ?? season.year ?? '';
}

export async function fetchSeasons(): Promise<Season[]> {
  const snap = await getDocs(collection(dbTracker, 'seasons'));

  return snap.docs
    .map((doc) => ({ ...(doc.data() as Season), id: doc.id }))
    .sort((a, b) => getSortKey(b).localeCompare(getSortKey(a)));
}