import CarOffers from '@/components/shop/main/offers/carOffers';
import OfferGroups from '@/components/shop/main/offers/offerGroups';
import PremiumPasses from '@/components/shop/main/offers/premiumPasses';
import CurrencyPacks from '@/components/shop/shared/currencyPacks';
import type { Shop, ShopOfferGroup, ShopTab } from '@/types/shop';

interface Props {
  shop: Shop;
  tab: ShopTab;
  groups: ShopOfferGroup[];
}

export default function TabContent({ shop, tab, groups }: Props) {
  if (tab.id === 'premiumPasses') return <PremiumPasses />;
  if (tab.id === 'searchByCar') return <CarOffers groups={groups} />;
  if (groups.length) return <OfferGroups groups={groups} tabName={tab.name} />;

  if (tab.id === 'currencies') {
    return (
      <div className="shopCurrencies">
        <div>
          <CurrencyPacks title="Token packs" currency="Tokens" packs={shop.tokenPacks ?? []} />
        </div>
        <div>
          <CurrencyPacks title="Credit packs" currency="Credits" packs={shop.creditPacks ?? []} />
        </div>
      </div>
    );
  }

  return tab.link ? null : <p>More details are being added.</p>;
}