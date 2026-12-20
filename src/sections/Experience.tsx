import { education, roles } from '@/data/site';
import { ChapterHead } from '@/components/portfolio/ChapterHead';

/** Hackathon results, split into a headline figure and its context (facts from src/data/site.ts). */
const results = [
  { big: 'Top 70', of: 'of 3,300+ teams', name: 'AlgoVerse Hackathon 2025' },
  { big: 'Top 15', of: 'with NavDrishti', name: 'Eclipse 6.0' },
  { big: 'Finale', of: 'MLSA, GLA University', name: 'Trivizardathon 1.0' },
];

function SubHead({ n, children }: { n: string; children: string }) {
  return (
    <h3 className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">
      <span className="text-accent">{n}</span> {children}
    </h3>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section relative" aria-labelledby="experience-title">
      <div className="wrap">
        <ChapterHead
          n="03"
          file="experience.tsx"
          id="experience-title"
          title={
            <>
              Experi<span className="text-accent">ence</span>
            </>
          }
          aside="Where I've been doing the work: internships, the placement cell, and the degree underneath it all."
        />

        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <SubHead n="A">Roles</SubHead>
            {/* Timeline */}
            <ol className="relative mt-6 border-l border-bone/15 pl-6 sm:pl-10">
              {roles.map((r, i) => (
                <li key={r.org} className="group relative pb-12 last:pb-0" data-reveal style={{ ['--d' as string]: `${i * 60}ms` }}>
                  <span
                    className="absolute -left-[calc(1.5rem+5px)] top-1.5 h-[9px] w-[9px] rotate-45 border border-accent bg-ink transition-colors duration-300 group-hover:bg-accent sm:-left-[calc(2.5rem+5px)]"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent">{r.period ?? 'Internship · dates to be added'}</p>
                  <h4 className="disp mt-3 text-[clamp(2rem,1.4rem+2vw,3.25rem)] transition-transform duration-500 group-hover:translate-x-1">{r.role}</h4>
                  <p className="mt-1 text-bone-2">{r.org}</p>
                  <ul className="mt-5 max-w-2xl space-y-2 leading-relaxed text-bone/80">
                    {r.points.map((p) => (
                      <li key={p} className="grid grid-cols-[1.25rem_1fr]">
                        <span className="text-accent" aria-hidden="true">
                          ▸
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-1.5 text-bone/70" aria-label="Skills used">
                    {r.tags.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-14 lg:col-span-4">
            <div data-reveal>
              <SubHead n="B">Education</SubHead>
              <div className="mt-6 border-2 border-bone/80 p-6 shadow-[6px_6px_0_#FF5A1F]">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent">{education.period} · B.Tech</p>
                <p className="disp mt-3 text-[clamp(2.4rem,1.8rem+2vw,3.25rem)]">USICT, GGSIPU</p>
                <p className="mt-3 text-bone/85">{education.degree}</p>
                <p className="mt-1 text-[0.9375rem] text-muted">{education.institution}</p>
              </div>
            </div>

            <div data-reveal style={{ ['--d' as string]: '100ms' }}>
              <SubHead n="C">Hackathons</SubHead>
              <ul className="mt-6 border-t border-bone/60">
                {results.map((h) => (
                  <li key={h.name} className="flex items-baseline justify-between gap-4 border-b py-4 rule">
                    <div>
                      <p className="font-medium">{h.name}</p>
                      <p className="text-[0.875rem] text-muted">{h.of}</p>
                    </div>
                    <p className="disp shrink-0 text-[2.25rem] text-accent">{h.big}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
