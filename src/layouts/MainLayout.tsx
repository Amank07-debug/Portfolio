import { Outlet } from 'react-router-dom';
import { SiteNav } from '@/components/portfolio/SiteNav';
import { SiteFooter } from '@/components/portfolio/SiteFooter';

export default function MainLayout() {
  return (
    <div className="pf relative min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className="relative">
        <Outlet />
      </main>
      <SiteFooter />
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
