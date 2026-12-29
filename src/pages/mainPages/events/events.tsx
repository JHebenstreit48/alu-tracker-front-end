import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';

export default function Events() {
  return (
    <div className="events">
      <PageTab title="Events">
        <Header className="eventsHeader" />
        <main className="PageBody events-body">
          <h1>Events</h1>
          <p>Coming soon.</p>
        </main>
      </PageTab>
    </div>
  );
}