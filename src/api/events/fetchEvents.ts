import { collection, getDocs } from 'firebase/firestore';
import { dbTracker } from '@/Firebase/client';
import type { GameEvent } from '@/types/events';

let cachedEvents: Promise<GameEvent[]> | null = null;

async function loadEvents(): Promise<GameEvent[]> {
  const snap = await getDocs(collection(dbTracker, 'events'));

  return snap.docs
    .map((doc) => ({ ...(doc.data() as GameEvent), id: doc.id }))
    .sort((a, b) => (b.start ?? '').localeCompare(a.start ?? ''));
}

export function fetchEvents(): Promise<GameEvent[]> {
  if (!cachedEvents) {
    cachedEvents = loadEvents().catch((err) => {
      cachedEvents = null;
      throw err;
    });
  }

  return cachedEvents;
}