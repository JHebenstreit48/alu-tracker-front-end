import { lazy } from 'react';

const Shop = lazy(() => import('@/pages/mainPages/shop/shop'));
const MainShopContent = lazy(() => import('@/components/shop/main/mainShopContent'));
const EventShopsContent = lazy(() => import('@/components/shop/events/eventShopsContent'));
const EventShopInfo = lazy(() => import('@/components/shop/events/eventShopInfo'));

export const shopRoutes = [
  {
    path: '/shop',
    element: <Shop />,
    children: [
      { index: true as const, element: <MainShopContent /> },
      { path: 'events', element: <EventShopsContent /> },
      { path: 'events/:id', element: <EventShopInfo /> },
    ],
  },
];