import EventCard from '@/components/events/overview/eventCard';
import type { GameEvent } from '@/types/events';

interface Props {
  title: string;
  events: GameEvent[];
  isOpen: boolean;
}

export default function EventSection({ title, events, isOpen }: Props) {
  if (!events.length) return null;

  return (
    <details className="eventSection" open={isOpen}>
      <summary>
        <h2>{title}</h2>
        <span className="eventSection__count">{events.length}</span>
      </summary>
      <ul className="eventCards">
        {events.map((event) => (
          <li key={event.id}>
            <EventCard event={event} />
          </li>
        ))}
      </ul>
    </details>
  );
}