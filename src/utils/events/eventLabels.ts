const TYPE_LABELS: Record<string, string> = {
  spotlight: 'Spotlight',
  driveSyndicate: 'Drive Syndicate',
  starway: 'Starway',
  specialEvent: 'Special Event',
  grandPrix: 'Grand Prix',
  seasonalRevving: 'Seasonal Revving',
  showroom: 'Showroom',
  gauntlet: 'Gauntlet',
  mayhem: 'Mayhem',
  tle: 'TLE',
  unleashed: 'Unleashed',
  burstOfSpeed: 'Burst of Speed',
  carHunt: 'Car Hunt',
  epicHunt: 'Epic Hunt',
  cup: 'Cup',
};

export function getEventTypeLabel(eventType: string): string {
  return TYPE_LABELS[eventType] ?? eventType;
}