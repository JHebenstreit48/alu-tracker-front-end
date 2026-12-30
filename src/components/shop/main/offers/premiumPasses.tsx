import OfferCard from '@/components/shop/main/offers/offerCard';
import { usePasses } from '@/hooks/passes/usePasses';
import type { Price } from '@/types/passes';
import { formatPrice } from '@/utils/passes';
import { getDefaultItem } from '@/utils/shared/seasonItems';

function getPrice(prices: Price[] = []): string {
  return prices.length ? formatPrice(prices[0]) : 'Not known yet';
}

function getOtherPrices(prices: Price[] = []): string[] {
  return prices
    .slice(1)
    .map((price) => `${price.platforms.join(', ')}: ${formatPrice(price)}`);
}

export default function PremiumPasses() {
  const legend = usePasses('legend');
  const bonus = usePasses('bonus');

  const track = getDefaultItem(legend.passes)?.paidTrack;
  const options = [track?.normal, track?.ultimate].flatMap((option) => option ?? []);
  const bonusPasses = [...bonus.passes].sort((a, b) => a.name.localeCompare(b.name));

  if (legend.loading || bonus.loading) return <p>Loading passes...</p>;

  return (
    <ul className="offerCards">
      {options.map((option) => (
        <OfferCard
          key={option.name}
          name={option.name}
          price={getPrice(option.prices)}
          details={['Lasts the whole season', ...getOtherPrices(option.prices)]}
        />
      ))}
      {bonusPasses.map((pass) => (
        <OfferCard
          key={pass.id}
          name={pass.name}
          price={getPrice(pass.prices)}
          details={pass.durationDays ? [`Lasts ${pass.durationDays} days`] : []}
        />
      ))}
    </ul>
  );
}