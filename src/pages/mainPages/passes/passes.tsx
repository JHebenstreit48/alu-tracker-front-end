import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';

export default function Passes() {
  return (
    <div className="passes">
      <PageTab title="Passes">
        <Header className="passesHeader" />
        <main className="PageBody passes-body">
          <h1>Passes</h1>
          <p>Coming soon.</p>
        </main>
      </PageTab>
    </div>
  );
}