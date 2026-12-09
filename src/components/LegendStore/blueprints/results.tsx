import { useLegendStoreBlueprints } from '@/hooks/LegendStore/blueprints/useLegendStoreBlueprints';
import { filterBlueprints } from '@/utils/LegendStore/blueprints/filterBlueprints';
import ClassGroups from '@/components/LegendStore/shared/classGroups';
import BlueprintPriceTable from '@/components/LegendStore/blueprints/priceTable';
import type { LegendStoreFilters } from '@/types/LegendStore';

type Props = {
  filters: LegendStoreFilters;
};

export default function BlueprintResults({ filters }: Props) {
  const { items, loading, error } = useLegendStoreBlueprints();

  if (loading) return <p>Loading blueprints...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <ClassGroups
      rows={filterBlueprints(items, filters)}
      columns={7}
      renderTable={(groups) => <BlueprintPriceTable groups={groups} />}
    />
  );
}