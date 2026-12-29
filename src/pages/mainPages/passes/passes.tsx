import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';
import { PassesTabs } from '@/components/passes';

import '@/scss/passes/index.scss';

export default function Passes() {
  return (
    <div className="passes">
      <PageTab title="Passes">
        <Header className="passesHeader" />
        <main className="PageBody passes-body">
          <PassesTabs />
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </main>
      </PageTab>
    </div>
  );
}