import type { CarLabPoint, PointFilter, PointKind } from '@/types/CarLab/carLab';

export const POINT_FILTERS: readonly PointFilter[] = ['all', 'stages', 'stars'];

export const POINT_FILTER_LABELS: Record<PointFilter, string> = {
  all: 'All',
  stages: 'Stages',
  stars: 'Star max',
};

// Stock and gold frame every view; stages and star max can be hidden.
export function keepsKind(kind: PointKind, filter: PointFilter): boolean {
  if (kind === 'stock' || kind === 'gold' || filter === 'all') return true;
  return filter === 'stages' ? kind === 'stage' : kind === 'star';
}

// Kind from a point id such as "stage-3", "star-1", "stock" or "gold".
export function kindFromId(id: string): PointKind {
  if (id.startsWith('stage-')) return 'stage';
  if (id.startsWith('star-')) return 'star';
  return id === 'gold' ? 'gold' : 'stock';
}

export function filterPoints(points: CarLabPoint[], filter: PointFilter): CarLabPoint[] {
  return points.filter((point) => keepsKind(point.kind, filter));
}

export function filterIds(ids: string[], filter: PointFilter): string[] {
  return ids.filter((id) => keepsKind(kindFromId(id), filter));
}