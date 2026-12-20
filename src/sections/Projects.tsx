import type { CSSProperties, ReactNode } from 'react';
import { bench, inProgress, profile, work, type Work } from '@/data/site';
import { AkhadaFigure, NavFigure, TerraFigure } from '@/components/portfolio/Figures';
import { ChapterHead } from '@/components/portfolio/ChapterHead';

/** Each project lives in its own colour world, taken from its illustration. */
const worlds: Record<string, { figure: ReactNode; bg: string; fg: string; hl: string; shadow: string; line: string }> = {
  terravision: { figure: <TerraFigure />, bg: '#17130E', fg: '#F4EFE6', hl: '#F2A93B', shadow: '#F2A93B', line: 'rgba(244,239,230,.14)' },
  akhada: { figure: <AkhadaFigure />, bg: '#E6D7BF', fg: '#1A1410', hl: '#9E3B26', shadow: '#1A1410', line: 'rgba(26,20,16,.16)' },
  navdrishti: { figure: <NavFigure />, bg: '#0E1230', fg: '#EEF0FF', hl: '#7BE0A6', shadow: '#7BE0A6', line: 'rgba(238,240,255,.14)' },
};

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] opacity-75">{label}</p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Card({ w, i }: { w: Work; i: number }) {
  const t = worlds[w.id];
  const style = { background: t.bg, color: t.fg, ['--i' as string]: i } as CSSProperties;
  const slug = w.id === 'terravision' ? 'terra-vision' : w.id;
  return (
    <article aria-labelledby={`p-${w.id}`} className="stack-card relative overflow-hidden rounded-[10px] shadow-[0_-30px_80px_-30px_rgba(0,0,0,.8)]" style={style}>
      {/* Editor tab */}
      <div className="flex items-center justify-between gap-4 border-b px-5 py-2.5 font-mono text-[0.7rem] sm:px-8" style={{ borderColor: t.line }}>
        <span className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full" style={{ background: t.hl }} aria-hidden="true" />
          {slug}.case.md
        </span>
        <span className="flex items-center gap-4">
          {w.badge && (
            <span className="hidden border px-2 py-0.5 uppercase tracking-[0.1em] sm:inline" style={{ color: t.hl, borderColor: t.hl }}>
              ★ {w.badge}
            </span>
          )}
          <span className="opacity-75">
            {w.index} / {String(work.length).padStart(2, '0')}
          </span>
        </span>
      </div>

      <div className="grid gap-10 p-5 sm:p-8 lg:min-h-[min(42rem,calc(100vh-9.5rem))] lg:grid-cols-12 lg:gap-10 lg:p-10">
        <div className="relative flex flex-col lg:col-span-5">
          <span
            className="disp outline-text pointer-events-none absolute -bottom-6 -left-2 text-[clamp(8rem,16vw,15rem)] leading-none opacity-[.22]"
            style={{ ['--stroke' as string]: t.fg }}
            aria-hidden="true"
          >
            {w.index}
          </span>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] opacity-70">{w.category}</p>
          <h3 id={`p-${w.id}`} className="disp mt-4 text-[clamp(3.2rem,1.6rem+5.4vw,7rem)]" style={{ color: t.hl }}>
            {w.title}
          </h3>
          {w.badge && (
            <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.12em] sm:hidden" style={{ color: t.hl }}>
              ★ {w.badge}
            </p>
          )}

          <div className="relative mt-8 space-y-6">
            <Field label="The problem">
              <p className="text-[1.3rem] font-medium leading-snug tracking-[-0.02em]">{w.oneLiner}</p>
            </Field>
            <Field label="What I built">
              <p className="leading-relaxed opacity-80">{w.description}</p>
            </Field>
          </div>

          <div className="relative mt-auto pt-10">
            <ul className="flex flex-wrap gap-1.5" aria-label={`${w.title} technology`}>
              {w.stack.map((s) => (
                <li key={s} className="tag opacity-90">
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href={w.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn h-11 border border-current px-5 hover:-translate-x-0.5 hover:-translate-y-0.5"
                style={{ boxShadow: `4px 4px 0 ${t.shadow}` }}
              >
                {w.github.toLowerCase().endsWith('amank07-debug') ? 'GitHub profile' : 'View repository'}
                <span className="sr-only">: {w.title}</span> <span className="arrow arrow-ne" aria-hidden="true">↗</span>
              </a>
              {w.live && (
                <a href={w.live} target="_blank" rel="noopener noreferrer" className="btn h-11 px-5" style={{ background: t.hl, color: t.bg }}>
                  Live demo <span className="arrow arrow-ne" aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:col-span-7">
          <figure className={w.id === 'terravision' ? '' : 'group'}>
            <div className={`fig-frame ${w.id === 'terravision' ? 'aspect-[2/1]' : 'aspect-[880/520]'}`}>
              <div className="fig-inner h-full w-full">{t.figure}</div>
            </div>
            <figcaption className="mt-3 flex justify-between gap-4 text-[0.8125rem] opacity-65">
              <span>{w.figure.caption}</span>
              {w.id === 'terravision' && <span className="hidden shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.12em] sm:inline">Interactive</span>}
            </figcaption>
          </figure>

          <div className="border-t pt-6" style={{ borderColor: t.line }}>
            <Field label="My part">
              <ul className="space-y-2.5 text-[0.9375rem] leading-relaxed">
                {w.contribution.map((c) => (
                  <li key={c} className="grid grid-cols-[1.25rem_1fr] opacity-90">
                    <span style={{ color: t.hl }} aria-hidden="true">
                      ▸
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </Field>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section relative" aria-labelledby="work-title">
      <div className="wrap">
        <ChapterHead
          n="02"
          file="projects.tsx"
          id="work-title"
          title={
            <>
              Selected <span className="text-accent">work</span>
            </>
          }
          aside="Three different problems: reading a city, finding a gym nearby, and warning someone in time. The figures are illustrations I made for each project, not screenshots."
        />

        <div className="mt-14 space-y-6 md:mt-20 lg:space-y-[14vh] lg:pb-[6vh]">
          {work.map((w, i) => (
            <Card key={w.id} w={w} i={i} />
          ))}
        </div>

        {/* In progress + bench */}
        <div className="mt-24 grid gap-14 md:mt-32 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5" data-reveal>
            <p className="label">In progress · public repo</p>
            {inProgress.map((p) => (
              <a
                key={p.title}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 block border border-bone/15 bg-ink-2 p-6 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:border-bone/60 hover:shadow-[6px_6px_0_#FF5A1F]"
              >
                <span className="flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F2D27A]" aria-hidden="true" /> Work in progress
                  </span>
                  <span className="arrow arrow-ne text-accent" aria-hidden="true">
                    ↗
                  </span>
                </span>
                <span className="disp mt-5 block text-[3rem]">{p.title}</span>
                <span className="mt-2 block text-bone-2">{p.note}</span>
                <span className="mt-5 flex flex-wrap gap-1.5 text-bone/70">
                  {p.stack.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </span>
              </a>
            ))}
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-reveal style={{ ['--d' as string]: '100ms' }}>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <p className="label">On the bench · write-ups in progress</p>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link font-mono text-[0.72rem] uppercase tracking-[0.12em] text-bone/80 hover:text-bone"
              >
                All repos ↗
              </a>
            </div>
            <ul className="mt-4 border-t border-bone/60">
              {bench.map((name, i) => (
                <li key={name} className="group flex items-baseline justify-between gap-4 border-b py-3 rule">
                  <span className="flex items-baseline gap-5">
                    <span className="font-mono text-xs text-accent">{String(i + 4).padStart(2, '0')}</span>
                    <span className="disp outline-text outline-hover text-[clamp(2.4rem,5vw,4rem)]">{name}</span>
                  </span>
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted">Case study soon</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
