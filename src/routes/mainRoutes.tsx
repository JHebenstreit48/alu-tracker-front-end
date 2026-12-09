import { lazy } from 'react';

const Home = lazy(() => import('@/pages/MainPages/Home/Home'));
const Brands = lazy(() => import('@/pages/MainPages/Brands/Brands'));
const BrandInfo = lazy(() => import('@/pages/Subpages/Miscellaneous/BrandInfo'));
const Cars = lazy(() => import('@/pages/MainPages/CarInfo/Cars'));
const GarageLevels = lazy(() => import('@/pages/MainPages/GarageLevels/GarageLevels'));
const LegendStorePrices = lazy(() => import('@/pages/MainPages/LegendStore/LegendStore'));
const CarLab = lazy(() => import('@/pages/MainPages/carLab/CarLab'));
const Feedback = lazy(() => import('@/pages/MainPages/Feedback/Feedback'));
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