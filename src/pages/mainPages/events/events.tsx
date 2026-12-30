import { EventsContent } from '@/components/events';
import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';

import '@/scss/events/index.scss';

export default function Events() {
  return (
    <div className="events">
      <PageTab title="Events">
        <Header className="eventsHeader" />
        <main className="PageBody events-body">
          <EventsContent />
        </main>
      </PageTab>
    </div>
  );
}