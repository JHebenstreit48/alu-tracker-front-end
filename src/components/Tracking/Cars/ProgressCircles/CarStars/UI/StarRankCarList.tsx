import { Link } from 'react-router-dom';
import type { Car } from '@/types/shared/car';
import type { StarRank } from '@/types/Tracking/starRankStats';
import { generateCarKey } from '@/utils/shared/StorageUtils';

interface StarRankCarListProps {
  rank: StarRank;
  cars: Car[];
  onClose: () => void;
}

export default function StarRankCarList({ rank, cars, onClose }: StarRankCarListProps) {
  const sorted = [...cars].sort((a, b) =>
    `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`)
  );

  return (
    <div className="starRankCarList">
      <div className="starRankCarListHeader">
        <h4 className="starRankCarListTitle">
          {'★'.repeat(rank)} {cars.length} {cars.length === 1 ? 'car' : 'cars'}
        </h4>
        <button type="button" className="starRankCarListClose" onClick={onClose}>
          Close
        </button>
      </div>

      <ul className="starRankCarListItems">
        {sorted.map((car) => {
          const slug = car.normalizedKey ?? generateCarKey(car.brand, car.model);
          return (
            <li key={slug}>
              <Link to={`/cars/${slug}`} className="starRankCarLink">
                <span>
                  {car.brand} {car.model}
                </span>
                <span className="starRankCarMeta">
                  {car.class} · max {car.stars}★
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}