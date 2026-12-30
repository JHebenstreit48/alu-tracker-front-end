const SPECIAL_TYPES: Record<string, string> = {
  spotlight: 'Spotlight',
  driveSyndicate: 'Drive Syndicate',
  starway: 'Starway',
  specialEvent: 'Special Event',
  grandPrix: 'Grand Prix',
  seasonalRevving: 'Seasonal Revving',
  showroom: 'Showroom',
  gauntlet: 'Gauntlet',
  mayhem: 'Mayhem',
};

const DAILY_TYPES: Record<string, string> = {
  tle: 'TLE',
  unleashed: 'Unleashed',
  burstOfSpeed: 'Burst of Speed',
  carHunt: 'Car Hunt',
  epicHunt: 'Epic Hunt',
  cup: 'Cup',
};

const SEASON_NAMES: Record<string, string> = {
  ferrariSeason: 'Ferrari Season',
  shellAndSnow: 'Shell and Snow',
};

export function isDailyType(eventType: string): boolean {
  return eventType in DAILY_TYPES;
}

export function getEventTypeLabel(eventType: string): string {
  return SPECIAL_TYPES[eventType] ?? DAILY_TYPES[eventType] ?? eventType;
}

export function getSeasonLabel(seasonId: string): string {
  return SEASON_NAMES[seasonId] ?? seasonId;
}