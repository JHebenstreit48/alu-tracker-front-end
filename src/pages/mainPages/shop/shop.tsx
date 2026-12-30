import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';
import { ShopTabs } from '@/components/shop';

import '@/scss/shop/index.scss';

export default function Shop() {
  return (
    <div className="shop">
      <PageTab title="Shop">
        <Header className="shopHeader" />
        <main className="PageBody events-body">
          <ShopTabs />
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </main>
      </PageTab>
    </div>
  );
}