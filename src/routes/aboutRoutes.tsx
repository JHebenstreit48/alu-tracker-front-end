import { lazy } from 'react';
import { Navigate } from 'react-router-dom';

const About = lazy(() => import('@/pages/Subpages/Miscellaneous/About'));
const AboutContent = lazy(() => import('@/components/About/AboutContent'));
const AboutCommunity = lazy(() => import('@/components/About/AboutCommunity'));
const GameInfo = lazy(() => import('@/components/About/GameInfo'));
const SourcesContent = lazy(() => import('@/components/About/Sources/SourcesContent'));

export const aboutRoutes = [
  {
    path: '/about',
    element: <About />,
    children: [
      { index: true as const, element: <AboutContent /> },
      { path: 'community', element: <AboutCommunity /> },
      { path: 'game', element: <GameInfo /> },
      { path: 'sources', element: <SourcesContent /> },
    ],
  },
  { path: '/sources', element: <Navigate to="/about/sources" replace /> },
];