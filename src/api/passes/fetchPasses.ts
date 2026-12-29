import { collection, getDocs, query, where } from 'firebase/firestore';
import { dbTracker } from '@/Firebase/client';
import type { Pass, PassType } from '@/types/passes';

export async function fetchPasses(passType: PassType): Promise<Pass[]> {
  const snap = await getDocs(
    query(collection(dbTracker, 'passes'), where('passType', '==', passType))
  );

  return snap.docs
    .map((doc) => ({ ...(doc.data() as Pass), id: doc.id }))
    .sort((a, b) => (b.start ?? '').localeCompare(a.start ?? ''));
}