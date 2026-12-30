import { createBrowserRouter, Outlet } from 'react-router-dom';
import { Suspense } from 'react';
import App from '@/App';
import ErrorPage from '@/pages/Error/ErrorPage';
import { mainRoutes } from '@/routes/mainRoutes';
import { carRoutes } from '@/routes/carRoutes';
import { passesRoutes } from '@/routes/passesRoutes';
import { shopRoutes } from '@/routes/shopRoutes';
import { aboutRoutes } from '@/routes/aboutRoutes';
import { accountRoutes } from '@/routes/accountRoutes';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        element: (
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        ),
        children: [
          ...mainRoutes,
          ...carRoutes,
          ...passesRoutes,
          ...shopRoutes,
          ...aboutRoutes,
          ...accountRoutes,
        ],
      },
    ],
  },
]);