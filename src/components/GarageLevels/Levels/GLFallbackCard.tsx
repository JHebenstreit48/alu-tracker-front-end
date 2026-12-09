import { useState } from 'react';
import type { Car } from '@/types/GarageLevels';

type Props = {
  car: Car;
};

export default function GLFallbackCard({ car }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const name = `${car.brand} ${car.model}`;

  return (
    <article className="glCard">
      <div className={`glCard__media${loaded && !errored ? ' is-loaded' : ''}`}>
        {!errored && (
          <img
            className="glCard__image"
            src={car.image}
            alt={name}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
          />
        )}

        {(!loaded || errored) && (
          <span className="glCard__placeholder">
            {errored ? 'Image unavailable' : 'Loading…'}
          </span>
        )}
      </div>

      <p className="glCard__name">{name}</p>
    </article>
  );
}