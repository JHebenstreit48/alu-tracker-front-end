import type { Brand, BrandsByLetter } from '@/types/Brands';

/**
 * Groups brands by first letter (same rule as getAvailableLetters),
 * sorted A–Z within each letter. A brand listed under several
 * countries appears once.
 */
export function groupBrandsByLetter(manufacturers: Brand[]): BrandsByLetter {
  const seen = new Set<string>();

  const groupedByLetter = manufacturers.reduce((acc: BrandsByLetter, manufacturer) => {
    if (seen.has(manufacturer.slug)) return acc;
    seen.add(manufacturer.slug);

    const firstLetter = manufacturer.brand.charAt(0).toUpperCase();
    if (!acc[firstLetter]) acc[firstLetter] = [];

    acc[firstLetter].push(manufacturer);
    return acc;
  }, {});

  Object.keys(groupedByLetter).forEach((letter) => {
    groupedByLetter[letter].sort((a, b) => a.brand.localeCompare(b.brand));
  });

  return groupedByLetter;
}