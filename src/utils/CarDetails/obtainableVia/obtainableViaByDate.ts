import type { ObtainableMethod, ObtainableStatus, ObtainableViaEntry } from '@/types/shared/car';
import { getItemStatus } from '@/utils/shared/seasonItems';

const DAY_MS = 24 * 60 * 60 * 1000;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function getValidDate(date?: string): string | undefined {
  return date && ISO_DATE.test(date) ? date : undefined;
}

function getCloseDate(lastDay?: string): string | undefined {
  if (!lastDay) return undefined;
  const time = Date.parse(lastDay);
  return Number.isNaN(time) ? undefined : new Date(time + DAY_MS).toISOString().slice(0, 10);
}

function getStatusByDate(status: ObtainableStatus, method: ObtainableMethod): ObtainableStatus {
  if (typeof method === 'string') return status;
  if (status !== 'upcoming' && status !== 'current') return status;

  const start = getValidDate(method.start);
  const end = getCloseDate(getValidDate(method.end));
  if (end && getItemStatus({ id: '', name: '', end }) === 'Ended') return 'inactive';
  if (start && getItemStatus({ id: '', name: '', start }) === 'Current') return 'current';
  return status;
}

function getStart(method: ObtainableMethod): string {
  return typeof method === 'string' ? '' : (method.start ?? '');
}

function sortNewestFirst(methods: ObtainableMethod[]): ObtainableMethod[] {
  return [...methods].sort((a, b) => getStart(b).localeCompare(getStart(a)));
}

export function groupByDate(groups: ObtainableViaEntry[]): ObtainableViaEntry[] {
  const incoming = new Map<ObtainableStatus, ObtainableMethod[]>();

  const next = groups.map((group) => ({
    ...group,
    methods: group.methods.filter((method) => {
      const status = getStatusByDate(group.status, method);
      if (status === group.status) return true;
      incoming.set(status, [...(incoming.get(status) ?? []), method]);
      return false;
    }),
  }));

  if (incoming.size === 0) return groups;

  incoming.forEach((methods, status) => {
    const target = next.find((group) => group.status === status);
    if (target) target.methods = sortNewestFirst([...methods, ...target.methods]);
    else next.push({ status, methods: sortNewestFirst(methods) });
  });

  return next.filter((group) => group.methods.length > 0);
}