import { useLegendStoreFilters } from '@/hooks/LegendStore/filters/useLegendStoreFilters';
import { useLegendStoreView } from '@/hooks/LegendStore/filters/useLegendStoreView';
import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';
import FilterBar from '@/components/LegendStore/filters/filterBar';
import BlueprintResults from '@/components/LegendStore/blueprints/results';
import TradeCoinResults from '@/components/LegendStore/tradeCoins/results';
import ImportResults from '@/components/LegendStore/imports/results';
import '@/scss/legendStore/index.scss';

export default function LegendStorePrices() {
  const { filters, setFilters, reset } = useLegendStoreFilters();
  const { view, currency, selectBlueprints, selectImports } = useLegendStoreView();

  const table =
    view === 'imports' ? (
      <ImportResults filters={filters} />
    ) : currency === 'tradeCoins' ? (
      <TradeCoinResults filters={filters} />
    ) : (
      <BlueprintResults filters={filters} />
    );

  return (
    <PageTab title="Legend Store Prices">
      <Header />
      <FilterBar
        filters={filters}
        onChange={setFilters}
        onReset={reset}
        view={view}
        currency={currency}
        onSelectBlueprints={selectBlueprints}
        onSelectImports={selectImports}
      />
      <div className="legendStoreGrid">{table}</div>
    </PageTab>
  );
}