import { Link } from 'react-router-dom';
import type { Pass, PassOption } from '@/types/passes';
import { formatPrice, getCarName } from '@/utils/passes';

export default function PassOptionCard({ pass, option }: { pass: Pass; option: PassOption }) {
  const cars = option.guaranteedCars ?? [];

  return (
    <article className="passOption">
      <h3>{option.name}</h3>
      {option.prices.map((price) => (
        <p key={`${price.region}-${price.platforms.join('-')}`} className="passOption__price">
          <strong>{formatPrice(price)}</strong> {price.region} ({price.platforms.join(', ')})
        </p>
      ))}
      <ul className="passOption__benefits">
        {option.benefits.map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
      {cars.length > 0 && (
        <p className="passOption__cars">
          Guaranteed cars:{' '}
          {cars.map((key, index) => (
            <span key={key}>
              {index > 0 && ', '}
              <Link to={`/cars/${key}`}>{getCarName(pass, key)}</Link>
            </span>
          ))}
        </p>
      )}
    </article>
  );
}