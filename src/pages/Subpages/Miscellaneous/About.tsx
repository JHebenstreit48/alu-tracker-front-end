import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';
import AboutTabs from '@/components/About/AboutTabs';

import '@/scss/about/index.scss';

export default function About() {
  return (
    <div>
      <PageTab title="About">
        <Header className="aboutHeader" />
        <main className="PageBody">
          <AboutTabs />
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </main>
      </PageTab>
    </div>
  );
}