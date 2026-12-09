import LevelSelect from '@/components/LegendStore/filters/levelSelect';
import StoreViewToggle from '@/components/LegendStore/filters/storeViewToggle';
import type { LegendStoreFilters } from '@/types/LegendStore';
import type { BlueprintCurrency, StoreView } from '@/hooks/LegendStore/filters/useLegendStoreView';

type Props = {
  filters: LegendStoreFilters;
  onChange: (next: LegendStoreFilters) => void;
  onReset: () => void;
  view: StoreView;
  currency: BlueprintCurrency;
  onSelectBlueprints: (currency?: BlueprintCurrency) => void;
  onSelectImports: () => void;
};

export default function FilterBar({
  filters,
  onChange,
  onReset,
  view,
  currency,
  onSelectBlueprints,
  onSelectImports,
}: Props) {
  const update = (patch: Partial<LegendStoreFilters>) => onChange({ ...filters, ...patch });

  return (
    <section className="lsFilterBar">
      <input id="lsFilterFold" className="lsFilterBar__fold" type="checkbox" />
      <label htmlFor="lsFilterFold" className="lsFilterBar__heading">
        Filters
      </label>

      <div className="lsFilterBar__body">
        <div className="lsFilterBar__row">
          <LevelSelect
            label="Cumulative GL"
            title="Cumulative Garage Level"
            value={filters.selectedCumulativeLevel}
            onChange={(v) => update({ selectedCumulativeLevel: v })}
          />
          <LevelSelect
            label="Individual GL"
            title="Individual Garage Level"
            value={filters.selectedIndividualLevel}
            onChange={(v) => update({ selectedIndividualLevel: v })}
          />

          <label className="DropdownLabel">
            Star Rank
            <select
              className="dropdownSelector"
              value={filters.selectedStarRank ?? ''}
              onChange={(e) =>
                update({
                  selectedStarRank: e.target.value ? parseInt(e.target.value, 10) : null,
                })
              }
            >
              <option value="">All Ranks</option>
              {[3, 4, 5, 6].map((rank) => (
                <option key={rank} value={rank}>
                  {rank} Stars
                </option>
              ))}
            </select>
          </label>

          <label className="DropdownLabel">
            Rarity
            <select
              className="dropdownSelector"
              value={filters.selectedCarRarity ?? ''}
              onChange={(e) => update({ selectedCarRarity: e.target.value || null })}
            >
              <option value="">All Rarities</option>
              <option value="Uncommon" className="optionUncommon">Uncommon</option>
              <option value="Rare" className="optionRare">Rare</option>
              <option value="Epic" className="optionEpic">Epic</option>
            </select>
          </label>

          <label className="DropdownLabel lsFilterBar__search">
            Search
            <input
              id="searchInput"
              type="text"
              placeholder="Brand, model, or both"
              value={filters.searchTerm}
              onChange={(e) => update({ searchTerm: e.target.value })}
            />
          </label>

          <button className="resetButton" onClick={onReset}>
            Reset
          </button>
        </div>

        <StoreViewToggle
          view={view}
          currency={currency}
          onSelectBlueprints={onSelectBlueprints}
          onSelectImports={onSelectImports}
        />
      </div>
    </section>
  );
}