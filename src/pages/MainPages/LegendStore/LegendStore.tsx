import { useState } from "react";
import { useLegendStoreFilters } from "@/hooks/LegendStore/useLegendStoreFilters";
import { useLegendStoreView } from "@/hooks/LegendStore/useLegendStoreView";
import Header from "@/components/Shared/header/Header";
import PageTab from "@/components/Shared/Navigation/PageTab";
import Filters from "@/components/LegendStore/Filters";
import Tables from "@/components/LegendStore/Tables";
import TradeCoinTables from "@/components/LegendStore/TradeCoinTables";
import ImportTables from "@/components/LegendStore/ImportTables";
import MobileViewToggle, { type MobileView } from "@/components/LegendStore/MobileViewToggle";
import StoreViewToggle from "@/components/LegendStore/StoreViewToggle";
import "@/scss/legendStore/index.scss";

export default function LegendStorePrices() {
  const { filters, setFilters, reset } = useLegendStoreFilters();
  const [mobileView, setMobileView] = useState<MobileView>("card");
  const { view, currency, selectBlueprints, selectImports } = useLegendStoreView();

  const table =
    view === "imports" ? (
      <ImportTables filters={filters} mobileView={mobileView} />
    ) : currency === "tradeCoins" ? (
      <TradeCoinTables filters={filters} mobileView={mobileView} />
    ) : (
      <Tables filters={filters} mobileView={mobileView} />
    );

  return (
    <PageTab title="Legend Store Prices">
      <Header />
      <Filters filters={filters} onChange={setFilters} onReset={reset} />
      <StoreViewToggle
        view={view}
        currency={currency}
        onSelectBlueprints={selectBlueprints}
        onSelectImports={selectImports}
      />
      <MobileViewToggle view={mobileView} onChange={setMobileView} />
      <div className="legendStoreGrid">{table}</div>
    </PageTab>
  );
}