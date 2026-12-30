import RewardLines from '@/components/events/shared/rewardLines';
import OfferCard from '@/components/shop/main/offers/offerCard';
import type { ShopOffer } from '@/types/shop';
import { formatShopPrice } from '@/utils/shop';

function getDetails(offer: ShopOffer): string[] {
  const limit = offer.limit ? `Purchase limit: ${offer.limit}` : '';
  return [offer.note ?? '', limit].filter(Boolean);
}

export default function OfferCards({ offers }: { offers: ShopOffer[] }) {
  return (
    <ul className="offerCards">
      {offers.map((offer) => (
        <OfferCard
          key={offer.name}
          name={offer.name}
          price={offer.access ?? formatShopPrice(offer.price)}
          details={getDetails(offer)}
        >
          {offer.rewards && <RewardLines rewards={offer.rewards} />}
        </OfferCard>
      ))}
    </ul>
  );
}