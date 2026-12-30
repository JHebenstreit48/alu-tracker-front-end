import { lazy } from 'react';

const Home = lazy(() => import('@/pages/mainPages/home/home'));
const Cars = lazy(() => import('@/pages/mainPages/carInfo/cars'));
const GarageLevels = lazy(() => import('@/pages/mainPages/garageLevels/GarageLevels'));
const LegendStorePrices = lazy(() => import('@/pages/mainPages/legendStore/LegendStore'));
const CarLab = lazy(() => import('@/pages/mainPages/carLab/CarLab'));
const Brands = lazy(() => import('@/pages/mainPages/brands/Brands'));
const BrandInfo = lazy(() => import('@/pages/Subpages/Miscellaneous/BrandInfo'));
const Events = lazy(() => import('@/pages/mainPages/events/events'));
const EventInfo = lazy(() => import('@/pages/mainPages/events/eventInfo'));
const Seasons = lazy(() => import('@/pages/mainPages/seasons/seasons'));
const Shop = lazy(() => import('@/pages/mainPages/shop/shop'));
const Feedback = lazy(() => import('@/pages/mainPages/feedback/Feedback'));
const QRCodePage = lazy(() => import('@/pages/Subpages/Miscellaneous/qrCode'));
const PrivacyPolicy = lazy(() => import('@/pages/Subpages/Miscellaneous/PrivacyPolicy'));

export const mainRoutes = [
  { index: true as const, element: <Home /> },
  { path: '/cars', element: <Cars /> },
  { path: '/garagelevels', element: <GarageLevels /> },
  { path: '/legendstoreprices', element: <LegendStorePrices /> },
  { path: '/car-lab', element: <CarLab /> },
  { path: '/brands', element: <Brands /> },
  { path: '/brands/:slug', element: <BrandInfo /> },
  { path: '/events', element: <Events /> },
  { path: '/events/:id', element: <EventInfo /> },
  { path: '/seasons', element: <Seasons /> },
  { path: '/shop', element: <Shop /> },
  { path: '/feedback', element: <Feedback /> },
  { path: '/qrcode', element: <QRCodePage /> },
  { path: '/privacy', element: <PrivacyPolicy /> },
];