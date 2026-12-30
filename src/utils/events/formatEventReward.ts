import type { EventReward } from '@/types/events';

const CAR_REWARD_LABELS: Record<string, string> = {
  blueprint: 'Blueprint',
  epicImportPart: 'Epic Import Part',
  key: 'Key',
  decal: 'Car Decal',
};

export function formatEventReward(reward: EventReward) {
  const amount = reward.amount?.toLocaleString('en-US');

  if (reward.type === 'wildCard') {
    const title = `Class ${reward.class}, ${reward.stars}★`;
    return { title, label: 'Wild Card', value: amount ? `x${amount}` : '' };
  }

  if (reward.type === 'currency') {
    return { title: reward.name ?? '', label: '', value: amount ?? '' };
  }

  return {
    title: reward.name ?? '',
    label: CAR_REWARD_LABELS[reward.type] ?? '',
    value: amount ? `x${amount}` : '',
  };
}