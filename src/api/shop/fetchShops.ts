import { collection, getDocs } from 'firebase/firestore';
import { dbTracker } from '@/Firebase/client';
import type { Shop } from '@/types/shop';

let cachedShops: Promise<Shop[]> | null = null;

async function loadShops(): Promise<Shop[]> {
  const snap = await getDocs(collection(dbTracker, 'shops'));

  return snap.docs
    .map((doc) => ({ ...(doc.data() as Shop), id: doc.id }))
    .sort((a, b) => (b.start ?? '').localeCompare(a.start ?? ''));
}

export function fetchShops(): Promise<Shop[]> {
  if (!cachedShops) {
    cachedShops = loadShops().catch((err) => {
      cachedShops = null;
      throw err;
    });
  }

  return cachedShops;
}