import { lazy } from 'react';

const Home = lazy(() => import('@/pages/mainPages/home/Home'));
const Brands = lazy(() => import('@/pages/mainPages/brands/Brands'));
const BrandInfo = lazy(() => import('@/pages/Subpages/Miscellaneous/BrandInfo'));
const Cars = lazy(() => import('@/pages/mainPages/carInfo/Cars'));
const GarageLevels = lazy(() => import('@/pages/mainPages/garageLevels/GarageLevels'));
const LegendStorePrices = lazy(() => import('@/pages/mainPages/legendStore/LegendStore'));
const CarLab = lazy(() => import('@/pages/mainPages/carLab/CarLab'));
const Feedback = lazy(() => import('@/pages/mainPages/feedback/Feedback'));
const QRCodePage = lazy(() => import('@/pages/Subpages/Miscellaneous/qrCode'));
const PrivacyPolicy = lazy(() => import('@/pages/Subpages/Miscellaneous/PrivacyPolicy'));

export const mainRoutes = [
  { index: true as const, element: <Home /> },
  { path: '/brands', element: <Brands /> },
  { path: '/brands/:slug', element: <BrandInfo /> },
  { path: '/cars', element: <Cars /> },
  { path: '/garagelevels', element: <GarageLevels /> },
  { path: '/legendstoreprices', element: <LegendStorePrices /> },
  { path: '/car-lab', element: <CarLab /> },
  { path: '/feedback', element: <Feedback /> },
  { path: '/qrcode', element: <QRCodePage /> },
  { path: '/privacy', element: <PrivacyPolicy /> },
];