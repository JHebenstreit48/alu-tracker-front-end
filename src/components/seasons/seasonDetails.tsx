import { Link } from 'react-router-dom';
import EventCard from '@/components/events/overview/eventCard';
import type { GameEvent } from '@/types/events';
import type { Season } from '@/types/seasons';
import { formatDate } from '@/utils/passes';
import { getItemStatus } from '@/utils/shared/seasonItems';

const STATUS_ORDER = ['Current', 'Upcoming', 'Ended'];

function getOrder(event: GameEvent): number {
  return STATUS_ORDER.indexOf(getItemStatus(event));
}

export default function SeasonDetails({ season, events }: { season: Season; events: GameEvent[] }) {
  const seasonEvents = events
    .filter((event) => event.seasonId === season.id)
    .sort((a, b) => getOrder(a) - getOrder(b));

  return (
    <>
      <div className="seasonDetails">
        <p>
          {season.start
            ? `${formatDate(season.start)} to ${formatDate(season.end)}`
            : `${season.year} (exact dates unknown)`}
        </p>
        {season.update && <p>Update: {season.update}</p>}
        {season.legendPassId && (
          <p>
            <Link to={`/passes?id=${season.legendPassId}`}>View Legend Pass and missions</Link>
          </p>
        )}
        <h4>Events this season</h4>
        {!seasonEvents.length && <p>Events are being added.</p>}
      </div>
      {seasonEvents.length > 0 && (
        <ul className="eventCards">
          {seasonEvents.map((event) => (
            <li key={event.id}>
              <EventCard event={event} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}