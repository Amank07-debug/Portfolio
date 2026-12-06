import type { ReactNode } from 'react';
import { bench, work, type Work } from '@/data/site';
import { AkhadaFigure, NavFigure, TerraFigure } from '@/components/portfolio/Figures';

const figures: Record<string, ReactNode> = {
  terravision: <TerraFigure />,
  akhada: <AkhadaFigure />,
  navdrishti: <NavFigure />,
};

function Figure({ w, interactive }: { w: Work; interactive?: boolean }) {
  const frame = (
    <figure>
      <div className="reveal-clip relative aspect-[880/520] overflow-hidden" data-reveal>
        <div className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.035]" data-parallax>
          {figures[w.id]}
        </div>
      </div>
      <figcaption className="meta mt-3 normal-case tracking-normal">{w.figure.caption}</figcaption>
    </figure>
  );
  if (interactive) return <div className="group" data-cursor="Drag ⟷">{frame}</div>;
  return (
    <a href={w.github} target="_blank" rel="noopener noreferrer" className="group block" data-cursor="Code ↗" aria-label={`${w.title} on GitHub`}>
      {frame}
    </a>
  );
}

function Details({ w, cols = false }: { w: Work; cols?: boolean }) {
  return (
    <div className={cols ? 'grid gap-10 md:grid-cols-3' : 'space-y-8'} data-fade>
      <div>
        <p className="it text-2xl leading-snug text-bone">{w.oneLiner}</p>
        <p className="mt-4 leading-relaxed text-bone/70">{w.description}</p>
        {w.badge && (
          <p className="mt-5 inline-block -rotate-2 border border-[#8fa2ff] px-2 py-1 font-plex text-[10px] uppercase tracking-[0.08em] text-[#8fa2ff]">{w.badge}</p>
        )}
      </div>
      <div>
        <p className="meta mb-3">My part</p>
        <ul className="space-y-2.5 text-[15px] leading-relaxed text-bone/85">
          {w.contribution.map((c) => (
            <li key={c} className="grid grid-cols-[1.1rem_1fr]">
              <span className="text-[#8fa2ff]">→</span>
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="meta mb-3">Built with</p>
        <p className="font-plex text-[13px] leading-7 text-bone/85">{w.stack.join(' · ')}</p>
        <div className="mt-6 flex gap-6 font-plex text-xs uppercase tracking-[0.08em]">
          <a href={w.github} target="_blank" rel="noopener noreferrer" className="u-link">GitHub ↗</a>
          {w.live && (
            <a href={w.live} target="_blank" rel="noopener noreferrer" className="u-link">Live demo ↗</a>
          )}
        </div>
      </div>
    </div>
  );
}

function Head({ w, align = 'left' }: { w: Work; align?: 'left' | 'right' }) {
  return (
    <header className={`mb-8 ${align === 'right' ? 'text-right' : ''}`}>
      <div className={`meta flex gap-6 ${align === 'right' ? 'justify-end' : ''}`}>
        <span className="text-bone">({w.index})</span>
        <span>{w.category}</span>
      </div>
      <h3 className="disp mt-3 overflow-hidden text-[clamp(2.4rem,10.6vw,10.5rem)]" data-stretch>
        {w.title}
      </h3>
    </header>
  );
}

export default function Projects() {
  const [tv, ak, nd] = work;
  return (
    <section id="work" data-theme="dark" className="relative py-28 md:py-40">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8">
          <p className="meta col-span-12 md:col-span-3">03 · Selected work</p>
          <h2 className="col-span-12 text-[clamp(2.6rem,6vw,6rem)] leading-[0.95] md:col-span-9" data-split>
            <span className="it">Things I've</span> <span className="disp tracking-[-0.04em]">BUILT</span>
            <sup className="ml-2 align-top font-plex text-sm text-smoke">(03)</sup>
          </h2>
          <p className="col-span-12 max-w-lg text-lg leading-relaxed text-bone/70 md:col-span-6 md:col-start-4" data-fade>
            Three different problems: reading a city, finding a gym nearby, and warning someone in time. The figures are illustrations I made
            for each project, not screenshots.
          </p>
        </div>

        {/* 01: figure wide left, details right */}
        <article className="mt-28 md:mt-40">
          <Head w={tv} />
          <div className="grid grid-cols-12 gap-x-6 gap-y-10">
            <div className="col-span-12 lg:col-span-8">
              <Figure w={tv} interactive />
            </div>
            <div className="col-span-12 lg:col-span-4">
              <Details w={tv} />
            </div>
          </div>
        </article>

        {/* 02: mirrored and dropped, title right */}
        <article className="mt-32 md:mt-48">
          <Head w={ak} align="right" />
          <div className="grid grid-cols-12 gap-x-6 gap-y-10">
            <div className="order-2 col-span-12 lg:order-1 lg:col-span-4 lg:pt-24">
              <Details w={ak} />
            </div>
            <div className="order-1 col-span-12 lg:order-2 lg:col-span-7 lg:col-start-6">
              <Figure w={ak} />
            </div>
          </div>
        </article>

        {/* 03: full-bleed figure, details in columns */}
        <article className="mt-32 md:mt-48">
          <Head w={nd} />
          <Figure w={nd} />
          <div className="mt-12">
            <Details w={nd} cols />
          </div>
        </article>

        {/* bench */}
        <div className="mt-36 border-t rule pt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="meta">On the bench</p>
            <p className="meta">Write-ups in progress</p>
          </div>
          <ul className="mt-6">
            {bench.map((name, i) => (
              <li key={name} className="group flex items-baseline justify-between border-b rule py-4" data-fade>
                <span className="flex items-baseline gap-5">
                  <span className="font-plex text-xs text-smoke">{String(i + 4).padStart(2, '0')}</span>
                  <span className="it text-[clamp(1.8rem,4vw,3.2rem)] leading-none text-bone/60 transition-colors duration-300 group-hover:text-bone">{name}</span>
                </span>
                <span className="font-plex text-[11px] uppercase tracking-[0.08em] text-smoke">Case study soon</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
