import { Link } from 'react-router-dom';
import EventView from '@/components/events/eventView';
import type { GameEvent } from '@/types/events';
import { formatDate } from '@/utils/passes';
import { getItemStatus } from '@/utils/shared/seasonItems';

interface Props {
  event?: GameEvent;
  loading: boolean;
  error: boolean;
}

export default function EventDetails({ event, loading, error }: Props) {
  let message = 'This event was not found.';
  if (loading) message = 'Loading event...';
  if (error) message = 'Could not load this event. Please try again later.';

  return (
    <section className="eventsPanel">
      <Link to="/events" className="eventBack">
        ← All events
      </Link>
      {event ? (
        <>
          <div className="eventsTopBar">
            <h1 className="eventTitle">{event.name}</h1>
            <p className="eventDates">
              <strong>{getItemStatus(event)}</strong> {formatDate(event.start)} to{' '}
              {formatDate(event.end)}
            </p>
          </div>
          <EventView key={event.id} event={event} />
        </>
      ) : (
        <p className="eventsEmpty">{message}</p>
      )}
    </section>
  );
}