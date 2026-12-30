import type { Pass, Price, Reward } from '@/types/passes';

const TYPE_LABELS: Record<string, string> = {
  blueprint: 'Blueprint',
  epicImportPart: 'Epic Import Part',
  wildCard: 'Wild Card',
  currency: 'Currency',
  boost: 'Boost',
  pack: 'Card Pack',
  discount: 'Discount',
  emoticon: 'Emoticon',
  decal: 'Car Decal',
};

export function formatReward(reward: Reward) {
  const label = TYPE_LABELS[reward.type] ?? reward.type;
  const title =
    reward.type === 'wildCard' ? `Class ${reward.class}, ${reward.stars}★` : (reward.name ?? label);

  let value = '';
  if (reward.percent !== undefined) value = `+${reward.percent}%`;
  else if (reward.amount !== undefined) {
    const amount = reward.amount.toLocaleString('en-US');
    if (reward.type === 'currency') value = amount;
    else value = reward.type === 'boost' ? `+${amount}` : `x${amount}`;
  }

  return { label, title, value };
}

export function formatDate(date?: string): string {
  if (!date) return '';
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatPrice(price: Price): string {
  return price.amount.toLocaleString('en-US', { style: 'currency', currency: price.currency });
}

export function getCarName(pass: Pass, key: string): string {
  const tiers = [...(pass.paidTrack?.tiers ?? []), ...(pass.freeTrack?.tiers ?? [])];
  const match = tiers.flatMap((tier) => tier.rewards).find((r) => r.normalizedKey === key);
  return match?.name ?? key;
}