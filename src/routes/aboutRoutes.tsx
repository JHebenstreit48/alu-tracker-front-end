import { lazy } from 'react';
import { Navigate } from 'react-router-dom';

const About = lazy(() => import('@/pages/Subpages/Miscellaneous/About'));
const AboutContent = lazy(() => import('@/components/about/aboutContent'));
const AboutCommunity = lazy(() => import('@/components/about/aboutCommunity'));
const GameInfo = lazy(() => import('@/components/about/gameInfo'));
const SourcesContent = lazy(() => import('@/components/about/sources/sourcesContent'));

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