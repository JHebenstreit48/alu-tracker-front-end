import { lazy } from 'react';

const Home = lazy(() => import('@/pages/mainPages/home/home'));
const Brands = lazy(() => import('@/pages/mainPages/brands/Brands'));
const BrandInfo = lazy(() => import('@/pages/Subpages/Miscellaneous/BrandInfo'));
const Cars = lazy(() => import('@/pages/mainPages/carInfo/cars'));
const GarageLevels = lazy(() => import('@/pages/mainPages/garageLevels/GarageLevels'));
const LegendStorePrices = lazy(() => import('@/pages/mainPages/legendStore/LegendStore'));
const Seasons = lazy(() => import('@/pages/mainPages/seasons/seasons'));
const Events = lazy(() => import('@/pages/mainPages/events/events'));
const Passes = lazy(() => import('@/pages/mainPages/passes/passes'));
const Shop = lazy(() => import('@/pages/mainPages/shop/shop'));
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
  { path: '/seasons', element: <Seasons /> },
  { path: '/events', element: <Events /> },
  { path: '/passes', element: <Passes /> },
  { path: '/shop', element: <Shop /> },
  { path: '/car-lab', element: <CarLab /> },
  { path: '/feedback', element: <Feedback /> },
  { path: '/qrcode', element: <QRCodePage /> },
  { path: '/privacy', element: <PrivacyPolicy /> },
];