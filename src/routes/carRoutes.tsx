import { lazy } from 'react';

const CarDetails = lazy(() => import('@/pages/Subpages/CarData/CarDetailsAndTracker/CarDetails'));
const CarTracker = lazy(() => import('@/pages/Subpages/CarData/CarDetailsAndTracker/CarTracker'));
const FavoritesViews = lazy(
  () => import('@/pages/Subpages/CarData/CarDetailsAndTracker/favoritesAndViews')
);
const CarDataSubmission = lazy(
  () => import('@/pages/Subpages/CarData/CarDataUpdates/CarDataSubmission')
);
const AdminSubmissions = lazy(
  () => import('@/pages/Subpages/CarData/CarDataUpdates/AdminSubmissions')
);

export const carRoutes = [
  { path: '/cars/:slug', element: <CarDetails /> },
  { path: '/car-tracker/', element: <CarTracker /> },
  { path: '/car-tracker/favorites', element: <FavoritesViews /> },
  { path: '/car-data-submission', element: <CarDataSubmission /> },
  { path: '/admin/submissions', element: <AdminSubmissions /> },
];