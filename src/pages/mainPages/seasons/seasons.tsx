import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';

export default function Seasons() {
  return (
    <div className="seasons">
      <PageTab title="Seasons">
        <Header className="seasonsHeader" />
        <main className="PageBody seasons-body">
          <h1>Seasons</h1>
          <p>Coming soon.</p>
        </main>
      </PageTab>
    </div>
  );
}