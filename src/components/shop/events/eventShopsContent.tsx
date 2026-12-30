import { useState } from 'react';
import FilterSelect from '@/components/events/overview/filterSelect';
import EventShopSection from '@/components/shop/events/eventShopSection';
import ShopMessage from '@/components/shop/shared/shopMessage';
import { useShops } from '@/hooks/shop';
import { getEventTypeLabel } from '@/utils/events';
import { getItemStatus, getItemYears } from '@/utils/shared/seasonItems';

export default function EventShopsContent() {
  const { shops, loading, error } = useShops();
  const [type, setType] = useState('');
  const [year, setYear] = useState('');
  const eventShops = shops.filter((shop) => shop.shopType !== 'main');

  if (loading || error || !eventShops.length) {
    return <ShopMessage loading={loading} error={error} empty="No event shops added yet." />;
  }

  const types = [...new Set(eventShops.map((shop) => shop.shopType as string))].sort();
  const years = [...new Set(eventShops.flatMap(getItemYears))].sort().reverse();
  const visible = eventShops
    .filter((shop) => !type || shop.shopType === type)
    .filter((shop) => !year || getItemYears(shop).includes(year));
  const isFiltering = Boolean(type || year);

  return (
    <section className="eventsPanel" aria-label="Event Shops">
      <div className="seasonPicker shopFilters">
        <FilterSelect
          label="Type"
          allLabel="All types"
          value={type}
          options={types}
          getLabel={getEventTypeLabel}
          onChange={setType}
        />
        <FilterSelect
          label="Year"
          allLabel="All years"
          value={year}
          options={years}
          onChange={setYear}
        />
      </div>
      {!visible.length && <p className="eventNote">No event shops match these filters.</p>}
      <div className="eventSections" key={String(isFiltering)}>
        <EventShopSection
          title="Current Event Shops"
          shops={visible.filter((shop) => getItemStatus(shop) === 'Current')}
          isOpen
        />
        <EventShopSection
          title="Past Event Shops"
          shops={visible.filter((shop) => getItemStatus(shop) === 'Ended')}
          isOpen={isFiltering}
        />
      </div>
    </section>
  );
}