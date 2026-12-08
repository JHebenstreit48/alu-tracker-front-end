import { CarFiltersProps } from '@/types/Cars/Filters/CarFiltersProps';

import Dropdowns from '@/components/Cars/Filters/attributes/Dropdowns';
import Checkboxes from '@/components/Cars/Filters/attributes/Checkboxes';
import SearchBar from '@/components/Cars/Filters/attributes/SearchBar';

import '@/scss/cars/index.scss';

export default function CarFilters({
  onSearch,
  onStarsChange,
  onClassChange,
  onRarityChange,
  onBrandChange,
  onCountryChange,
  onPageSizeChange,
  onReset,
  selectedStars,
  selectedClass,
  selectedRarity,
  selectedBrand,
  selectedCountry,
  carsPerPage,
  availableStars,
  availableBrands,
  availableCountries,
  showOwned,
  showKeyCars,
  showRemoved,
  onToggleOwned,
  onToggleKeyCars,
  onToggleRemoved,
  searchTerm,
}: CarFiltersProps) {
  return (
    <div className="carFilters">
      {/* Phones only: CSS uses this to fold the box. Turned off on tablets/desktop. */}
      <input type="checkbox" id="carFiltersFold" className="filterFold" />

      <div className="filterHeading">
        <label htmlFor="carFiltersFold" className="filterToggle">
          Car Filters
          <span className="filterToggle__icon" aria-hidden="true">
            ▾
          </span>
        </label>
      </div>

      <Dropdowns
        onStarsChange={onStarsChange}
        onClassChange={onClassChange}
        onRarityChange={onRarityChange}
        onBrandChange={onBrandChange}
        onCountryChange={onCountryChange}
        onPageSizeChange={onPageSizeChange}
        selectedStars={selectedStars}
        selectedClass={selectedClass}
        selectedRarity={selectedRarity}
        selectedBrand={selectedBrand}
        selectedCountry={selectedCountry}
        carsPerPage={carsPerPage}
        availableStars={availableStars}
        availableBrands={availableBrands}
        availableCountries={availableCountries}
      />

      <SearchBar searchTerm={searchTerm} onSearch={onSearch} />

      <Checkboxes
        showOwned={showOwned}
        showKeyCars={showKeyCars}
        showRemoved={showRemoved}
        onToggleOwned={onToggleOwned}
        onToggleKeyCars={onToggleKeyCars}
        onToggleRemoved={onToggleRemoved}
      />

      <button className="resetButton" onClick={onReset}>
        Reset Filters
      </button>
    </div>
  );
}