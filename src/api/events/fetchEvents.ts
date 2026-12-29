import { collection, getDocs } from 'firebase/firestore';
import { dbTracker } from '@/Firebase/client';
import type { GameEvent } from '@/types/events';

export async function fetchEvents(): Promise<GameEvent[]> {
  const snap = await getDocs(collection(dbTracker, 'events'));

  return snap.docs
    .map((doc) => ({ ...(doc.data() as GameEvent), id: doc.id }))
    .sort((a, b) => (b.start ?? '').localeCompare(a.start ?? ''));
}