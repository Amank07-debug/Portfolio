import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile, sections } from '@/data/site';
import { useScroll } from '@/hooks/useScroll';

const blurbs: Record<string, string> = {
  top: 'Start again',
  about: 'Who I am, in a few honest lines',
  work: 'TerraVision, Akhada, NavDrishti',
  experience: 'AICTE Idea Lab, GreenCell, T&P Cell',
  stack: 'Tools I have actually shipped with',
  contact: 'Say hello',
};

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('top');
  const { scrollTo } = useScroll();

  // Track the section in view for the nav counter.
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    window.history.replaceState(null, '', id === 'top' ? '/portfolio' : `#${id}`);
    setTimeout(() => scrollTo(`#${id}`), open ? 350 : 0);
  };
  const idx = Math.max(0, sections.findIndex((s) => s.id === active));

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60] mix-blend-difference text-[#EEEBE4]">
        <div className="wrap flex items-center justify-between py-5">
          <button onClick={() => go('top')} className="flex items-baseline gap-3 font-arch text-[15px] font-bold tracking-tight" aria-label="Aman Kumar, back to top">
            AK<span className="font-plex text-[10px] font-normal tracking-[0.08em] opacity-70">/ Aman Kumar</span>
          </button>
          <div className="hidden items-center gap-2 font-plex text-[11px] uppercase tracking-[0.08em] sm:flex">
            <span className="tabular-nums opacity-70">{String(idx + 1).padStart(2, '0')}</span>
            <span className="h-px w-10 bg-current opacity-40" />
            <span className="w-28">{sections[idx].label}</span>
          </div>
          <div className="flex items-center gap-5 font-plex text-[11px] uppercase tracking-[0.08em]">
            <a href={profile.resumePath} download className="u-link hidden sm:inline">Résumé ↓</a>
            <button onClick={() => setOpen(true)} className="flex items-center gap-2" aria-expanded={open} aria-controls="site-index">
              Index
              <span className="grid gap-[3px]" aria-hidden="true">
                <span className="block h-px w-5 bg-current" />
                <span className="block h-px w-5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="site-index"
            aria-label="Site index"
            className="fixed inset-0 z-[70] flex flex-col bg-char text-bone"
            initial={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 3rem) 2.5rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            transition={{ duration: 0.75, ease: [0.7, 0, 0.2, 1] }}
          >
            <div className="wrap flex items-center justify-between py-5 font-plex text-[11px] uppercase tracking-[0.08em]">
              <span>Index</span>
              <button onClick={() => setOpen(false)} className="u-link">Close ✕</button>
            </div>
            <ul className="wrap flex flex-1 flex-col justify-center">
              {sections.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.18 + i * 0.05, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                  className="border-t border-bone/15 last:border-b"
                >
                  <button onClick={() => go(s.id)} className="group flex w-full items-baseline gap-5 py-2 text-left sm:py-3">
                    <span className="w-8 font-plex text-xs text-bone/50">{String(i + 1).padStart(2, '0')}</span>
                    <span className="disp text-[clamp(2.4rem,7vw,6rem)] transition-[font-variation-settings] duration-500 [font-variation-settings:'wdth'_80] group-hover:[font-variation-settings:'wdth'_125]">
                      {s.label}
                    </span>
                    <span className="it ml-auto hidden text-lg text-bone/0 transition-colors duration-300 group-hover:text-bone/70 md:block">{blurbs[s.id]}</span>
                  </button>
                </motion.li>
              ))}
            </ul>
            <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6 font-plex text-[11px] uppercase tracking-[0.08em]">
              <div className="flex gap-6">
                <a className="u-link" href={profile.socials.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                <a className="u-link" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                <a className="u-link" href={`mailto:${profile.email}`}>Email</a>
                <a className="u-link" href={profile.resumePath} download>Résumé ↓</a>
              </div>
              <Link to="/" className="u-link text-[#8fa2ff]">Explore my universe ↗</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
