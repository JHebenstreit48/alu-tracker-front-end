import { useLegendStoreImports } from '@/hooks/LegendStore/imports/useLegendStoreImports';
import { filterImports } from '@/utils/LegendStore/imports/filterImports';
import ClassGroups from '@/components/LegendStore/shared/classGroups';
import ImportPriceTable from '@/components/LegendStore/imports/priceTable';
import type { LegendStoreFilters } from '@/types/LegendStore';

type Props = {
  filters: LegendStoreFilters;
};

export default function ImportResults({ filters }: Props) {
  const { items, loading, error } = useLegendStoreImports();

  if (loading) return <p>Loading Import data...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <ClassGroups
      rows={filterImports(items, filters)}
      columns={5}
      renderTable={(groups) => <ImportPriceTable groups={groups} />}
    />
  );
}