import { lazy, Suspense } from 'react';
import { Navigate, type RouteObject } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import Home from '@/pages/Home';

// The 3D campus is code-split, so the portfolio at / never downloads it.
const WorldPage = lazy(() => import('@/world/WorldPage'));

const routes: RouteObject[] = [
  {
    element: <MainLayout />,
    children: [{ path: '/', element: <Home /> }],
  },
  {
    path: '/amanverse',
    element: (
      <Suspense fallback={<div style={{ position: 'fixed', inset: 0, background: '#070a1f' }} />}>
        <WorldPage />
      </Suspense>
    ),
  },
  // Old links keep working.
  { path: '/portfolio', element: <Navigate to="/" replace /> },
  { path: '*', element: <Navigate to="/" replace /> },
];

export default routes;
