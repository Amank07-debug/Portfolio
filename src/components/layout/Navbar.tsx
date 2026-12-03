import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { navLinks, profile } from '@/data/portfolio';
import { useScroll } from '@/hooks/useScroll';
import { useTheme } from '@/hooks/useTheme';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollTo } = useScroll();
  const { theme, toggleTheme } = useTheme();

  const navigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setOpen(false);
    window.history.pushState(null, '', href);
    scrollTo(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-sm">
      <nav className="container-narrow flex min-h-16 items-center justify-between px-5 sm:px-8 lg:px-12" aria-label="Primary">
        <a href="#top" onClick={(event) => navigate(event, '#top')} className="font-display text-xl font-medium tracking-[-.05em] text-foreground">
          Aman Kumar<span className="text-accent">.</span>
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => navigate(event, link.href)}
              className="text-sm text-muted-foreground transition hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.resumePath}
            download
            className="border border-foreground/30 px-3 py-2 text-xs font-medium uppercase tracking-wider transition hover:bg-foreground/10 hover:text-primary"
          >
            Résumé
          </a>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-border/60 bg-surface/80 hover:bg-surface transition-colors"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-5 w-5 text-accent" /> : <Moon className="h-5 w-5 text-muted-foreground" />}
          </button>
        </div>
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-border/60 bg-surface/80 hover:bg-surface transition-colors"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-5 w-5 text-accent" /> : <Moon className="h-5 w-5 text-muted-foreground" />}
          </button>
          <button
            onClick={() => setOpen((value) => !value)}
            className="p-2"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-border/60 bg-background/95 backdrop-blur-sm px-5 pb-5 md:hidden">
          <div className="container-narrow flex flex-col pt-2">
            {navLinks.map((link) => (
              <a
                onClick={(event) => navigate(event, link.href)}
                key={link.href}
                href={link.href}
                className="border-b border-border/60 py-3 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              onClick={() => setOpen(false)}
              href={profile.resumePath}
              download
              className="pt-4 text-sm text-primary"
            >
              Download résumé
            </a>
          </div>
        </div>
      )}
    </header>
  );
}