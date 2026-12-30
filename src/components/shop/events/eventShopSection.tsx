import { Link } from 'react-router-dom';
import type { Shop } from '@/types/shop';
import { getEventTypeLabel } from '@/utils/events';
import { formatDate } from '@/utils/passes';

interface Props {
  title: string;
  shops: Shop[];
  isOpen: boolean;
}

export default function EventShopSection({ title, shops, isOpen }: Props) {
  if (!shops.length) return null;

  return (
    <details className="eventSection" open={isOpen}>
      <summary>
        <h2>{title}</h2>
        <span className="eventSection__count">{shops.length}</span>
      </summary>
      <ul className="eventCards">
        {shops.map((shop) => (
          <li key={shop.id}>
            <Link to={`/shop/events/${shop.id}`} className="eventCard">
              <span className="eventCard__type">{getEventTypeLabel(shop.shopType)}</span>
              <strong className="eventCard__name">{shop.name}</strong>
              <span>Currency: {shop.currency}</span>
              <span>
                {formatDate(shop.start)} to {formatDate(shop.end)}
              </span>
              <span className="eventCard__more">View shop</span>
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}