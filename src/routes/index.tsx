import { lazy, Suspense } from 'react';
import { type RouteObject } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import Home from '@/pages/Home';

const WorldPage = lazy(() => import('@/world/WorldPage'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: (
      <Suspense fallback={<div style={{ position: 'fixed', inset: 0, background: '#070a1f' }} />}>
        <WorldPage />
      </Suspense>
    ),
  },
  {
    element: <MainLayout />,
    children: [{ path: '/portfolio', element: <Home /> }],
  },
  {
    path: '*',
    element: (
      <Suspense fallback={null}>
        <WorldPage />
      </Suspense>
    ),
  },
];

export default routes;
