import EventTypeSelect from '@/components/events/eventTypeSelect';
import EventView from '@/components/events/eventView';
import SeasonPicker from '@/components/Shared/seasonPicker/seasonPicker';
import { useEvents, useEventType } from '@/hooks/events';
import { useSeasonPicker } from '@/hooks/shared/useSeasonPicker';
import { formatDate } from '@/utils/passes';
import { getItemStatus } from '@/utils/shared/seasonItems';

export default function EventsContent() {
  const { events, loading, error } = useEvents();
  const { type, types, filtered, setType } = useEventType(events);
  const picker = useSeasonPicker(filtered);
  const event = picker.selected;

  if (loading || error || !event) {
    let message = 'No events added yet.';
    if (loading) message = 'Loading events...';
    if (error) message = 'Could not load events. Please try again later.';

    return (
      <section className="eventsPanel">
        <p className="eventsEmpty">{message}</p>
      </section>
    );
  }

  return (
    <section className="eventsPanel" aria-label={event.name}>
      <div className="eventsTopBar">
        <div className="eventsFilters">
          <EventTypeSelect type={type} types={types} onChange={setType} />
          <SeasonPicker
            label="Event"
            year={picker.year}
            years={picker.years}
            items={picker.yearItems}
            selectedId={event.id}
            onYearChange={picker.selectYear}
            onItemChange={picker.selectItem}
          />
        </div>
        <p className="eventDates">
          <strong>{getItemStatus(event)}</strong> {formatDate(event.start)} to{' '}
          {formatDate(event.end)}
        </p>
      </div>
      <EventView key={event.id} event={event} />
    </section>
  );
}