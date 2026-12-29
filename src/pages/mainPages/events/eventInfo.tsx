import { useParams } from 'react-router-dom';
import { EventDetails } from '@/components/events';
import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';
import { useEvents } from '@/hooks/events';

import '@/scss/events/index.scss';

export default function EventInfo() {
  const { id } = useParams();
  const { events, loading, error } = useEvents();
  const event = events.find((item) => item.id === id);

  return (
    <div className="events">
      <PageTab title={event?.name ?? 'Event'}>
        <Header className="eventsHeader" />
        <main className="PageBody events-body">
          <EventDetails event={event} loading={loading} error={error} />
        </main>
      </PageTab>
    </div>
  );
}