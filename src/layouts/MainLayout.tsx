import { Outlet } from 'react-router-dom';
import { Cursor } from '@/components/portfolio/Cursor';
import { SiteNav } from '@/components/portfolio/SiteNav';

export default function MainLayout() {
  return (
    <div className="pf relative min-h-screen">
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-char focus:px-4 focus:py-2 focus:text-bone">
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className="relative">
        <Outlet />
      </main>
      <Cursor />
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
