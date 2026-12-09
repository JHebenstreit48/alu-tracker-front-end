import { useEffect, useState } from "react";
import type { LegendStoreFilters } from "@/types/LegendStore";

const defaultFilters: LegendStoreFilters = {
  selectedCarRarity: null,
  searchTerm: "",
  selectedCumulativeLevel: null,
  selectedIndividualLevel: null,
  selectedStarRank: null,
};

const STORAGE_KEY = "legendStoreFilters";

function loadFromStorage(): LegendStoreFilters {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultFilters;
    const parsed = JSON.parse(raw) as Partial<LegendStoreFilters>;
    return { ...defaultFilters, ...parsed };
  } catch {
    return defaultFilters;
  }
}

export function useLegendStoreFilters() {
  const [filters, setFilters] = useState<LegendStoreFilters>(loadFromStorage);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
  }, [filters]);

  const reset = () => setFilters(defaultFilters);

  return { filters, setFilters, reset };
}