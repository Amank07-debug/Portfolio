import { hero, profile } from '@/data/site';
import { LiveName } from '@/components/portfolio/LiveName';
import { UniverseBadge } from '@/components/portfolio/UniverseBadge';
import { Workbench } from '@/components/portfolio/Workbench';
import { useScroll } from '@/hooks/useScroll';

export default function Hero() {
  const { scrollTo } = useScroll();

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-20">
      <div className="wrap flex justify-between pt-4 meta" data-hero-fade>
        <span>Portfolio · 2024 → 2026</span>
        <span className="hidden sm:inline">28.59° N, 77.02° E · Dwarka, New Delhi</span>
      </div>

      <div className="wrap relative grid flex-1 grid-cols-12 items-center gap-x-6 gap-y-8 py-8 lg:py-4">
        <div className="col-span-12 lg:col-span-5">
          <p className="it text-[clamp(2.2rem,4.2vw,4rem)] leading-[1]" data-hero-fade>
            Developer.
            <br />
            Builder.
            <br />
            <span className="text-cobalt">Curious mind.</span>
          </p>
          <p className="mt-7 max-w-md text-[1.05rem] leading-relaxed text-char/80" data-hero-fade>
            {hero.statement}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4" data-hero-fade>
            <a href={profile.resumePath} download className="group inline-flex items-center gap-3 bg-char px-5 py-3 font-plex text-xs uppercase tracking-[0.08em] text-bone transition-colors hover:bg-cobalt" data-cursor="PDF ↓">
              Résumé
              <span className="transition-transform group-hover:translate-y-0.5">↓</span>
            </a>
            <p className="flex items-center gap-2.5 font-plex text-[11px] uppercase tracking-[0.06em]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cobalt" />
              </span>
              {hero.availability}
            </p>
          </div>
          <div className="mt-10 hidden items-center gap-4 md:flex" data-hero-fade>
            <UniverseBadge size={92} />
            <p className="max-w-[12rem] text-sm leading-snug text-char/60">
              Or skip the reading and walk around my <span className="it text-base text-char">3D campus</span>.
            </p>
          </div>
        </div>

        <div className="relative col-span-12 lg:col-span-7">
          <Workbench className="h-auto w-full" />
        </div>
      </div>

      <div className="wrap">
        <LiveName lines={hero.name} className="disp whitespace-nowrap text-[clamp(4.4rem,12.4vw,15.5rem)]" />
        <div className="mt-3 flex items-center justify-between border-t rule pb-5 pt-3 meta" data-hero-fade>
          <span className="text-char">{hero.disciplines.join(' / ')}</span>
          <button onClick={() => scrollTo('#about')} className="u-link hidden text-char sm:inline">Scroll ↓</button>
          <span className="hidden md:inline">Now: AI/ML Intern, AICTE Idea Lab</span>
        </div>
      </div>
    </section>
  );
}
