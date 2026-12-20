import { useEffect, useRef, useState } from 'react';
import { profile, sections } from '@/data/site';
import { CommandPalette } from './CommandPalette';

const chapters = sections;

/**
 * Editor title bar: the breadcrumb doubles as the chapter indicator, file tabs are
 * the navigation, and ⌘K opens the command palette (which is also the mobile menu).
 * A thin progress bar and a chapter rail show where you are in the story.
 */
export function SiteNav() {
  const [active, setActive] = useState('top');
  const [palette, setPalette] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The name reveal has no id of its own: it belongs to chapter 00 (data-chapter="top").
    const els = [...chapters.map((s) => document.getElementById(s.id)), ...document.querySelectorAll('[data-chapter]')].filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive((e.target as HTMLElement).dataset.chapter ?? e.target.id)), {
      rootMargin: '-45% 0px -54% 0px',
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Reading progress: one transform write per frame, no re-render.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty('transform', `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    const show = () => setPalette(true);
    window.addEventListener('keydown', key);
    window.addEventListener('palette:open', show);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('palette:open', show);
    };
  }, []);

  const idx = Math.max(0, chapters.findIndex((s) => s.id === active));
  const current = chapters[idx];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-bone/10 bg-ink/[.88] backdrop-blur-md">
        <div className="flex h-11 items-center gap-4 px-3 sm:px-4">
          <a href="#top" className="flex shrink-0 items-center gap-2.5">
            <span className="disp grid h-6 w-6 place-items-center bg-accent pt-px text-[0.8rem] text-ink" aria-hidden="true">
              AK
            </span>
            <span className="hidden font-mono text-[0.78rem] text-bone sm:inline">aman-kumar</span>
            <span className="sr-only">Aman Kumar, back to the start</span>
          </a>

          {/* Breadcrumb = where you are */}
          <p className="flex min-w-0 items-center gap-2 font-mono text-[0.75rem] text-muted" aria-live="polite">
            <span aria-hidden="true">›</span>
            <span className="truncate text-bone-2">{current.file}</span>
            <span className="hidden whitespace-nowrap text-muted/70 md:inline">
              — {String(idx).padStart(2, '0')} {current.label}
            </span>
          </p>

          <nav aria-label="Chapters" className="ml-auto hidden xl:block">
            <ul className="flex items-center">
              {chapters.slice(1).map((s) => {
                const on = s.id === active;
                return (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={on ? 'location' : undefined}
                      className={`relative flex h-11 items-center gap-1.5 border-l border-bone/10 px-3.5 font-mono text-[0.72rem] transition-colors ${
                        on ? 'bg-ink-2 text-bone' : 'text-muted hover:bg-ink-2/60 hover:text-bone'
                      }`}
                    >
                      <span className={on ? 'text-accent' : 'text-accent/60'} aria-hidden="true">
                        {s.file.endsWith('.ts') ? 'TS' : '⟨⟩'}
                      </span>
                      {s.file}
                      <span className={`absolute inset-x-0 top-0 h-[2px] bg-accent transition-opacity ${on ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1 xl:ml-2">
            <button
              type="button"
              onClick={() => setPalette(true)}
              className="flex h-8 items-center gap-2 rounded border border-bone/15 px-2.5 font-mono text-[0.72rem] text-bone-2 transition-colors hover:border-bone/40 hover:text-bone"
              aria-haspopup="dialog"
            >
              <span className="xl:hidden">Menu</span>
              <span className="hidden xl:inline">Search</span>
              <kbd className="hidden text-muted sm:inline">⌘K</kbd>
            </button>
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="hidden h-8 items-center whitespace-nowrap px-2.5 font-mono text-[0.72rem] text-bone-2 hover:text-bone 2xl:flex">
              GitHub ↗
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hidden h-8 items-center whitespace-nowrap px-2.5 font-mono text-[0.72rem] text-bone-2 hover:text-bone 2xl:flex">
              LinkedIn ↗
            </a>
            <a href={profile.resumePath} download className="ml-1 flex h-8 items-center gap-1.5 whitespace-nowrap bg-accent px-3 font-mono text-[0.72rem] font-medium text-ink transition-colors hover:bg-bone">
              resume.pdf <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="h-[2px] bg-bone/[.06]">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-accent" />
        </div>
      </header>

      {/* Chapter rail (desktop) */}
      <nav aria-label="Chapter progress" className={`fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-500 xl:block ${active === 'top' ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
        inert={active === 'top'}>
        <ol className="flex flex-col items-end gap-3">
          {chapters.map((s, i) => {
            const on = s.id === active;
            return (
              <li key={s.id}>
                <a href={`#${s.id}`} className="group flex items-center gap-3" aria-label={`Chapter ${i}: ${s.label}`} aria-current={on ? 'location' : undefined}>
                  <span
                    className={`rounded bg-ink/90 px-1.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] transition-all duration-300 ${
                      `translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 ${on ? 'text-bone' : 'text-muted'}`
                    }`}
                  >
                    {s.label}
                  </span>
                  <span className={`font-mono text-[0.65rem] tabular-nums ${on ? 'text-accent' : 'text-muted'}`}>{String(i).padStart(2, '0')}</span>
                  <span className={`block h-px transition-all duration-300 ${on ? 'w-8 bg-accent' : 'w-4 bg-bone/30 group-hover:w-6'}`} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </>
  );
}
