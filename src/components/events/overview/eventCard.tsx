import { Link } from 'react-router-dom';
import { useCarNames } from '@/hooks/events';
import type { GameEvent } from '@/types/events';
import { getCarLabel, getEventTypeLabel } from '@/utils/events';
import { formatDate } from '@/utils/passes';

export default function EventCard({ event }: { event: GameEvent }) {
  const names = useCarNames(event, event.mainCar ? [event.mainCar] : []);

  return (
    <Link to={`/events/${event.id}`} className="eventCard">
      <span className="eventCard__type">{getEventTypeLabel(event.eventType)}</span>
      <strong className="eventCard__name">{event.name}</strong>
      {event.mainCar && <span>Main car: {getCarLabel(names, event.mainCar)}</span>}
      <span>
        {formatDate(event.start)} to {formatDate(event.end)}
      </span>
      <span className="eventCard__more">View event</span>
    </Link>
  );
}