import type { Pass } from '@/types/passes';
import { formatPrice } from '@/utils/passes';

export default function BonusPassCard({ pass }: { pass: Pass }) {
  return (
    <article className="passOption bonusPass">
      <h2>{pass.name}</h2>
      {(pass.prices ?? []).map((price) => (
        <p key={`${price.region}-${price.platforms.join('-')}`} className="passOption__price">
          <strong>{formatPrice(price)}</strong> {price.region} ({price.platforms.join(', ')})
        </p>
      ))}
      {pass.durationDays && <p className="bonusPass__length">Lasts {pass.durationDays} days</p>}
      <ul>
        {(pass.benefits ?? []).map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
    </article>
  );
}