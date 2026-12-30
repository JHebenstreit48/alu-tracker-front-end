import { Link, useParams } from 'react-router-dom';
import EventShopStock from '@/components/shop/events/eventShopStock';
import EventShopSummary from '@/components/shop/events/eventShopSummary';
import ShopMessage from '@/components/shop/shared/shopMessage';
import { useShops } from '@/hooks/shop';
import { formatDate } from '@/utils/passes';
import { getItemStatus } from '@/utils/shared/seasonItems';

export default function EventShopInfo() {
  const { id } = useParams();
  const { shops, loading, error } = useShops();
  const shop = shops.find((item) => item.id === id && item.shopType !== 'main');

  if (loading || error || !shop) {
    return <ShopMessage loading={loading} error={error} empty="This shop was not found." />;
  }

  return (
    <section className="eventsPanel" aria-label={shop.name}>
      <Link to="/shop/events" className="eventBack">
        ← All event shops
      </Link>
      <div className="eventsTopBar">
        <h1 className="eventTitle">{shop.name}</h1>
        <p className="eventDates">
          <strong>{getItemStatus(shop)}</strong> {formatDate(shop.start)} to {formatDate(shop.end)}
        </p>
      </div>
      <EventShopSummary shop={shop} />
      <EventShopStock shop={shop} />
    </section>
  );
}