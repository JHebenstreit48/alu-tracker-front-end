import { Link } from 'react-router-dom';
import CarLink from '@/components/events/shared/carLink';
import type { CarNames, GameEvent } from '@/types/events';
import { getEventTypeLabel } from '@/utils/events';

export default function EventSummary({ event, names }: { event: GameEvent; names: CarNames }) {
  const supportCars = event.supportCars ?? [];

  return (
    <dl className="eventSummary">
      <div>
        <dt>Type</dt>
        <dd>{getEventTypeLabel(event.eventType)}</dd>
      </div>
      {event.mainCar && (
        <div>
          <dt>Main car</dt>
          <dd>
            <CarLink carKey={event.mainCar} names={names} />
          </dd>
        </div>
      )}
      {supportCars.length > 0 && (
        <div className="eventSummary__wide">
          <dt>Other cars</dt>
          <dd>
            {supportCars.map((key, index) => (
              <span key={key}>
                {index > 0 && ', '}
                <CarLink carKey={key} names={names} />
              </span>
            ))}
          </dd>
        </div>
      )}
      {event.currency && (
        <div>
          <dt>Currency</dt>
          <dd>{event.currency}</dd>
        </div>
      )}
      {event.passId && (
        <div>
          <dt>Pass</dt>
          <dd>
            <Link to={`/passes/spotlight?id=${event.passId}`}>View pass and missions</Link>
          </dd>
        </div>
      )}
      {event.shopId && (
        <div>
          <dt>Shop</dt>
          <dd>
            <Link to={`/shop/events/${event.shopId}`}>View event shop</Link>
          </dd>
        </div>
      )}
    </dl>
  );
}