import { lazy } from 'react';

const About = lazy(() => import('@/pages/Subpages/Miscellaneous/About'));
const AboutContent = lazy(() => import('@/components/About/AboutContent'));
const AboutCommunity = lazy(() => import('@/components/About/AboutCommunity'));
const GameInfo = lazy(() => import('@/components/About/GameInfo'));
const Sources = lazy(() => import('@/pages/Subpages/CarData/CarDetailsAndTracker/Sources'));

export const aboutRoutes = [
  {
    path: '/about',
    element: <About />,
    children: [
      { index: true as const, element: <AboutContent /> },
      { path: 'community', element: <AboutCommunity /> },
      { path: 'game', element: <GameInfo /> },
    ],
  },
  { path: '/sources', element: <Sources /> },
];