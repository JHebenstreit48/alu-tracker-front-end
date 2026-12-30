import type { ShopOfferCar, ShopOfferGroup } from '@/types/shop';
import { formatDate } from '@/utils/passes';
import { getItemStatus } from '@/utils/shared/seasonItems';

export function getOfferDates(group: ShopOfferGroup): string {
  if (!group.end) return group.seen ? `Seen ${formatDate(group.seen)}` : '';

  const { id, title, end } = group;
  const label = getItemStatus({ id, name: title, end }) === 'Ended' ? 'Ended' : 'Ends';
  return `${label} ${formatDate(end)}`;
}

export function groupCarsByClass(cars: ShopOfferCar[]): [string, ShopOfferCar[]][] {
  const classes = [...new Set(cars.map((car) => car.class))];
  return classes.map((name) => [name, cars.filter((car) => car.class === name)]);
}

function toSearchText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterCars(cars: ShopOfferCar[], carClass: string, search: string): ShopOfferCar[] {
  const wanted = toSearchText(search);
  return cars
    .filter((car) => !carClass || car.class === carClass)
    .filter((car) => toSearchText(car.name).includes(wanted));
}