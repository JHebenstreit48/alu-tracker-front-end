import EventFilters from '@/components/events/overview/eventFilters';
import EventSection from '@/components/events/overview/eventSection';
import { useEventFilters, useEvents } from '@/hooks/events';
import { isDailyType } from '@/utils/events';
import { getItemStatus } from '@/utils/shared/seasonItems';

export default function EventsContent() {
  const { events, loading, error } = useEvents();
  const { filtered, isFiltering, ...filters } = useEventFilters(events);

  if (loading || error || !events.length) {
    let message = 'No events added yet.';
    if (loading) message = 'Loading events...';
    if (error) message = 'Could not load events. Please try again later.';

    return (
      <section className="eventsPanel">
        <p className="eventsEmpty">{message}</p>
      </section>
    );
  }

  const current = filtered.filter((event) => getItemStatus(event) === 'Current');
  const special = current.filter((event) => !isDailyType(event.eventType));
  const daily = current.filter((event) => isDailyType(event.eventType));
  const upcoming = filtered.filter((event) => getItemStatus(event) === 'Upcoming');
  const past = filtered.filter((event) => getItemStatus(event) === 'Ended');

  return (
    <section className="eventsPanel" aria-label="Events">
      <EventFilters {...filters} />
      {!filtered.length && <p className="eventNote">No events match these filters.</p>}
      <div className="eventSections" key={String(isFiltering)}>
        <EventSection title="Current Special Events" events={special} isOpen />
        <EventSection title="Current Daily Events" events={daily} isOpen />
        <EventSection title="Upcoming Events" events={upcoming} isOpen={isFiltering} />
        <EventSection title="Past Events" events={past} isOpen={isFiltering} />
      </div>
    </section>
  );
}