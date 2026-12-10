import type { Car } from '@/types/shared/car';

export function getLocalFilteredCars(): Car[] {
  try {
    const raw = localStorage.getItem('filteredCars');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function setLocalFilteredCars(cars: Car[]) {
  try {
    localStorage.setItem('filteredCars', JSON.stringify(cars));
  } catch {
    // localStorage full or unavailable
  }
}