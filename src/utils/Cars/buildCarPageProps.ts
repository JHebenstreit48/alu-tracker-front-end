import type { CarDataProps } from '@/types/cars/filters/carPageProps';
import type { CarPageData } from '@/types/cars/carPageData';

// Turns the Cars page data into the props PageBody expects
export function buildCarPageProps(data: CarPageData): CarDataProps {
  const { handlers, toggles, sort, obtainMethod, currentStar, pagination } = data;

  return {
    loading: data.loading,
    trackerMode: data.trackerMode,
    error: data.error,
    filterProps: {
      searchTerm: handlers.searchTerm,
      selectedStars: handlers.selectedStars,
      selectedBrand: handlers.selectedBrand,
      selectedCountry: handlers.selectedCountry,
      selectedClass: handlers.selectedClass,
      selectedRarity: handlers.selectedRarity,
      showOwned: toggles.showOwned,
      showKeyCars: toggles.showKeyCars,
      showRemoved: toggles.showRemoved,
      currentStarRank: currentStar.currentStarRank,
      availableBrands: data.filteredBrands,
      availableCountries: data.availableCountries,
      carsPerPage: pagination.carsPerPage,
      onSearch: handlers.handleSearch,
      onStarsChange: handlers.handleStarFilter,
      onClassChange: handlers.handleClassChange,
      onRarityChange: handlers.handleRarityChange,
      onBrandChange: handlers.handleBrandChange,
      onCountryChange: handlers.handleCountryChange,
      onPageSizeChange: pagination.handlePageSizeChange,
      onToggleOwned: data.handleToggleOwned,
      onToggleKeyCars: toggles.toggleKeyCars,
      onToggleRemoved: toggles.toggleRemoved,
      onCurrentStarChange: currentStar.setCurrentStarRank,
      onReset: data.handleReset,
    },
    obtainMethodProps: {
      cars: data.cars,
      values: obtainMethod.values,
      onChange: obtainMethod.setValue,
      onReset: obtainMethod.reset,
    },
    viewMode: {
      sortMode: sort.sortMode,
      onSortModeChange: sort.setSortMode,
    },
    cars: pagination.paginatedCars,
    selectedClass: handlers.selectedClass,
    pagination: {
      currentPage: pagination.currentPage,
      totalPages: pagination.totalPages,
      totalFiltered: pagination.totalFiltered,
      rangeStart: pagination.rangeStart,
      rangeEnd: pagination.rangeEnd,
      onPageChange: pagination.handlePageChange,
    },
  };
}