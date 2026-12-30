import type { CarNames, EventReward, GameEvent } from '@/types/events';

function getAllRewards(event: GameEvent): EventReward[] {
  const stages = event.stages ?? [];

  return [
    ...stages.flatMap((stage) => (stage.conditions ?? []).map((condition) => condition.reward)),
    ...(event.progression ?? []).flatMap((row) => row.rewards),
    ...(event.milestones ?? []).flatMap((row) => row.rewards),
  ];
}

export function getEventCarKeys(event: GameEvent): string[] {
  const keys = [
    event.mainCar,
    ...(event.supportCars ?? []),
    ...(event.stages ?? []).map((stage) => stage.car),
  ];

  return [...new Set(keys.filter((key): key is string => Boolean(key)))];
}

export function getRewardCarNames(event: GameEvent): CarNames {
  const names: CarNames = {};

  for (const reward of getAllRewards(event)) {
    if (reward.normalizedKey && reward.name) names[reward.normalizedKey] = reward.name;
  }

  return names;
}

export function getCarLabel(names: CarNames, key: string): string {
  if (names[key]) return names[key];

  return key
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}