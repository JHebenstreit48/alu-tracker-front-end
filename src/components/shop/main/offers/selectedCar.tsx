import { Link } from 'react-router-dom';
import OfferCards from '@/components/shop/main/offers/offerCards';
import type { ShopOfferCar, ShopOfferGroup } from '@/types/shop';
import { getOfferDates } from '@/utils/shop';

interface Props {
  car: ShopOfferCar;
  group?: ShopOfferGroup;
  onClear: () => void;
}

export default function SelectedCar({ car, group, onClear }: Props) {
  return (
    <section className="offerGroup" aria-label={car.name}>
      <button type="button" className="carBack" onClick={onClear}>
        ← All cars
      </button>
      <div className="offerGroup__top">
        <h3>{car.name}</h3>
        <span>{group ? getOfferDates(group) : `Class ${car.class}`}</span>
        <Link to={`/cars/${car.normalizedKey}`}>View car</Link>
      </div>
      {group?.offers ? (
        <OfferCards offers={group.offers} />
      ) : (
        <p>The offers for this car have not been added yet.</p>
      )}
    </section>
  );
}