import { Link } from 'react-router-dom';
import type { Shop } from '@/types/shop';

export default function EventShopSummary({ shop }: { shop: Shop }) {
  const { refreshes, leftover, tips = [] } = shop;

  return (
    <>
      <dl className="eventSummary">
        <div>
          <dt>Currency</dt>
          <dd>{shop.currency}</dd>
        </div>
        {refreshes && (
          <div>
            <dt>Refreshes</dt>
            <dd>
              Up to {refreshes.perDay} per day, starting at {refreshes.costs.join(', then ')}{' '}
              {refreshes.currency}
            </dd>
          </div>
        )}
        {leftover && (
          <div>
            <dt>Leftover {shop.currency}</dt>
            <dd>
              {leftover.creditsPerToken} Credits each, up to{' '}
              {leftover.maxCredits.toLocaleString('en-US')} Credits
            </dd>
          </div>
        )}
        <div>
          <dt>Event</dt>
          <dd>
            <Link to={`/events/${shop.eventId}`}>View event</Link>
          </dd>
        </div>
      </dl>
      {tips.length > 0 && (
        <ul className="shopTips">
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      )}
    </>
  );
}