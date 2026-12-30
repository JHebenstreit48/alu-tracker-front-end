import { useState } from 'react';
import CarFilters from '@/components/shop/main/offers/carFilters';
import CarList from '@/components/shop/main/offers/carList';
import SelectedCar from '@/components/shop/main/offers/selectedCar';
import type { ShopOfferGroup } from '@/types/shop';
import { filterCars, getOfferDates } from '@/utils/shop';

export default function CarOffers({ groups }: { groups: ShopOfferGroup[] }) {
  const [carClass, setCarClass] = useState('');
  const [search, setSearch] = useState('');
  const [selectedKey, setSelectedKey] = useState('');

  const listGroup = groups.find((group) => group.cars?.length);
  const allCars = listGroup?.cars ?? [];
  const classes = [...new Set(allCars.map((car) => car.class))];
  const selected = allCars.find((car) => car.normalizedKey === selectedKey);

  if (!listGroup) return <p>No cars have been added yet.</p>;

  return (
    <>
      <CarFilters
        classes={classes}
        carClass={carClass}
        search={search}
        onClassChange={(value) => {
          setCarClass(value);
          setSelectedKey('');
        }}
        onSearchChange={(value) => {
          setSearch(value);
          setSelectedKey('');
        }}
      />
      {selected ? (
        <SelectedCar
          car={selected}
          group={groups.find((group) => group.title === selected.name)}
          onClear={() => setSelectedKey('')}
        />
      ) : (
        <>
          <CarList cars={filterCars(allCars, carClass, search)} onSelect={setSelectedKey} />
          <p className="mainShop__note">{getOfferDates(listGroup)}</p>
        </>
      )}
    </>
  );
}