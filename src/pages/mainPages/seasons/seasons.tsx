import { SeasonsContent } from '@/components/seasons';
import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';

import '@/scss/seasons/index.scss';

export default function Seasons() {
  return (
    <div className="seasons">
      <PageTab title="Seasons">
        <Header className="seasonsHeader" />
        <main className="PageBody events-body">
          <SeasonsContent />
        </main>
      </PageTab>
    </div>
  );
}