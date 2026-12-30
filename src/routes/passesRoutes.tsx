import { lazy } from 'react';

const Passes = lazy(() => import('@/pages/mainPages/passes/passes'));
const LegendPassContent = lazy(() => import('@/components/passes/legend/legendPassContent'));
const SpotlightPassContent = lazy(
  () => import('@/components/passes/spotlight/spotlightPassContent')
);
const BonusPassContent = lazy(() => import('@/components/passes/bonus/bonusPassContent'));

export const passesRoutes = [
  {
    path: '/passes',
    element: <Passes />,
    children: [
      { index: true as const, element: <LegendPassContent /> },
      { path: 'spotlight', element: <SpotlightPassContent /> },
      { path: 'bonus', element: <BonusPassContent /> },
    ],
  },
];