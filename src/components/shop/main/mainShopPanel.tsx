import { Link } from 'react-router-dom';
import ShopToolbar from '@/components/shop/main/shopToolbar';
import TabContent from '@/components/shop/main/tabContent';
import { useOfferSeason } from '@/hooks/shop';
import type { Shop, ShopTab } from '@/types/shop';
import { formatDate } from '@/utils/passes';

const REAL_MONEY_TABS = ['premiumPasses', 'currencies'];

interface Props {
  shop: Shop;
  tabs: ShopTab[];
  tab: ShopTab;
  onTabChange: (id: string) => void;
}

export default function MainShopPanel({ shop, tabs, tab, onTabChange }: Props) {
  const groups = (shop.offerGroups ?? []).filter((group) => group.tabId === tab.id);
  const { options, seasonId, visible, selectSeason } = useOfferSeason(groups);
  const hasRealMoney =
    REAL_MONEY_TABS.includes(tab.id) ||
    visible.some((group) => group.offers?.some((offer) => offer.price?.region));

  return (
    <section className="eventsPanel mainShop" aria-label={tab.name}>
      <ShopToolbar
        tabs={tabs}
        tabId={tab.id}
        seasons={options}
        seasonId={seasonId}
        onTabChange={onTabChange}
        onSeasonChange={selectSeason}
      />
      {tab.temporary && (
        <p className="eventDates">
          <strong>Temporary</strong>
          {tab.end && ` Until ${formatDate(tab.end)}`}
        </p>
      )}
      {tab.description && <p>{tab.description}</p>}
      <TabContent shop={shop} tab={tab} groups={visible} />
      {tab.link && (
        <p>
          <Link to={tab.link}>{tab.linkLabel ?? 'View more'}</Link>
        </p>
      )}
      {hasRealMoney && (
        <p className="mainShop__note">
          US prices before tax. Your price may differ by country or state.
        </p>
      )}
    </section>
  );
}