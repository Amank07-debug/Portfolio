import { Link } from 'react-router-dom';
import { profile } from '@/data/site';

export function SiteFooter() {
  return (
    <footer className="relative z-10 bg-ink">
      <div className="wrap flex flex-col gap-4 border-t py-6 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted rule sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name} · Designed &amp; built in Delhi
        </p>
        <div className="flex gap-6">
          <Link to="/amanverse" className="link hover:text-bone">
            Amanverse →
          </Link>
          <a href="#top" className="link hover:text-bone">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
