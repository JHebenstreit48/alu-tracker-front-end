import { useMemo } from 'react';
import { useCarAPI, useCarFilters, useCarHandlers, useCarPagination } from '@/hooks/cars';
import { useCarToggles } from '@/hooks/cars/toggles/useCarToggles';
import { useCarSort } from '@/hooks/cars/viewMode/useCarSort';
import { useObtainMethodFilters } from '@/hooks/cars/filters/obtainMethod/useObtainMethodFilters';
import { useObtainFilteredCars } from '@/hooks/cars/filters/obtainMethod/useObtainFilteredCars';
import { useRemovedFilteredCars } from '@/hooks/cars/filters/useRemovedFilteredCars';
import { useTrackerMode } from '@/hooks/shared/useTrackerMode';
import { getAllCarTrackingData } from '@/utils/shared/StorageUtils';
import { applyCarSort } from '@/utils/Cars/ViewMode/sortByGarageOrder';

/** Loads, filters, sorts and paginates cars for the Cars page. */
export function useCarPageData() {
  const handlers = useCarHandlers();
  const { searchTerm, selectedStars, selectedBrand, selectedCountry, selectedClass, selectedRarity } =
    handlers;
  const toggles = useCarToggles();
  const { showOwned, showKeyCars, showRemoved, clearRemoved } = toggles;
  const sort = useCarSort();

  const { trackerMode } = useTrackerMode();
  const tracking = getAllCarTrackingData();
  const { cars, loading, error } = useCarAPI(selectedClass);
  const obtainMethod = useObtainMethodFilters();

  const { filteredCars: attributeFilteredCars, filteredBrands, availableCountries } = useCarFilters({
    cars,
    tracking,
    searchTerm,
    selectedStars,
    selectedBrand,
    selectedCountry,
    selectedClass,
    selectedRarity,
    showOwned,
    showKeyCars,
  });

  const visibleCars = useRemovedFilteredCars(attributeFilteredCars, showRemoved);
  const sortedCars = useMemo(
    () => applyCarSort(visibleCars, sort.sortMode),
    [visibleCars, sort.sortMode]
  );
  const filteredCars = useObtainFilteredCars(sortedCars, obtainMethod.values);

  const filtersKey = JSON.stringify([
    searchTerm,
    selectedStars,
    selectedBrand,
    selectedCountry,
    selectedClass,
    selectedRarity,
    showOwned,
    showKeyCars,
    showRemoved,
    obtainMethod.values,
    sort.sortMode,
  ]);

  const pagination = useCarPagination(filteredCars, filtersKey);

  const handleReset = () => {
    handlers.handleResetFilters();
    clearRemoved();
  };

  return {
    handlers,
    toggles,
    sort,
    trackerMode,
    cars,
    loading,
    error,
    obtainMethod,
    filteredBrands,
    availableCountries,
    pagination,
    handleReset,
  };
}