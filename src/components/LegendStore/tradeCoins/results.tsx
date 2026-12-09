import { useLegendStoreTradeCoins } from '@/hooks/LegendStore/tradeCoins/useLegendStoreTradeCoins';
import { filterTradeCoins } from '@/utils/LegendStore/tradeCoins/filterTradeCoins';
import ClassGroups from '@/components/LegendStore/shared/classGroups';
import TradeCoinPriceTable from '@/components/LegendStore/tradeCoins/priceTable';
import type { LegendStoreFilters } from '@/types/LegendStore';

type Props = {
  filters: LegendStoreFilters;
};

export default function TradeCoinResults({ filters }: Props) {
  const { items, loading, error } = useLegendStoreTradeCoins();

  if (loading) return <p>Loading Trade Coin data...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <ClassGroups
      rows={filterTradeCoins(items, filters)}
      columns={4}
      renderTable={(groups) => <TradeCoinPriceTable groups={groups} />}
    />
  );
}