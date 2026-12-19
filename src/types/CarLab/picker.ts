export interface PickerFilterValues {
  carClass: string | null;
  rarity: string | null;
  stars: number | null;
}

export interface PickerOptions {
  classes: string[];
  rarities: string[];
  stars: number[];
}