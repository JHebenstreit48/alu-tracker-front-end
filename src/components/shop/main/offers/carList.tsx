import type { ShopOfferCar } from '@/types/shop';
import { groupCarsByClass } from '@/utils/shop';

interface Props {
  cars: ShopOfferCar[];
  onSelect: (key: string) => void;
}

export default function CarList({ cars, onSelect }: Props) {
  if (!cars.length) return <p>No cars match your search.</p>;

  return (
    <div className="offerCars">
      {groupCarsByClass(cars).map(([carClass, classCars]) => (
        <section key={carClass} aria-label={`Class ${carClass}`}>
          <h3>Class {carClass}</h3>
          <ul>
            {classCars.map((car) => (
              <li key={car.normalizedKey}>
                <button type="button" onClick={() => onSelect(car.normalizedKey)}>
                  {car.name}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}