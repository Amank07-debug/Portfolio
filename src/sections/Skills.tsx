import { useState } from 'react';
import { stack, usedIn } from '@/data/site';
import { ChapterHead } from '@/components/portfolio/ChapterHead';

function Where({ tool }: { tool: string | null }) {
  if (!tool) return <p className="text-bone-2">Hover or tap any tool to see where it showed up in my work.</p>;
  const where = usedIn(tool);
  return (
    <>
      <p className="disp text-[2.5rem] text-accent">{tool}</p>
      <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-muted">{where.length ? 'Used in' : 'Where'}</p>
      <p className="mt-1 text-[1.0625rem] text-bone">{where.length ? where.join(' · ') : 'Coursework and everyday work'}</p>
    </>
  );
}

export default function Skills() {
  const [tool, setTool] = useState<string | null>(null);

  return (
    <section id="stack" className="section relative" aria-labelledby="stack-title">
      <div className="wrap">
        <ChapterHead
          n="04"
          file="skills.ts"
          id="stack-title"
          title={
            <>
              Tech <span className="text-accent">stack</span>
            </>
          }
          aside="No ratings or percentage bars. Only tools backed by a project, an internship or my coursework. Pick one to see where it showed up."
        />

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24" data-reveal>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">
                <span className="text-accent">export const</span> stack <span className="text-bone/50">=</span> {'{'} {stack.length} groups, {stack.reduce((n, g) => n + g.items.length, 0)} tools {'}'}
              </p>
              <div className="mt-6 hidden min-h-[9rem] border-2 border-bone/80 p-5 shadow-[6px_6px_0_#FF5A1F] lg:block" aria-live="polite">
                <Where tool={tool} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            {stack.map((g, gi) => {
              const here = tool !== null && g.items.includes(tool);
              return (
                <div key={g.group} className="grid gap-3 border-t py-6 rule sm:grid-cols-[10rem_1fr] sm:gap-6" data-reveal>
                  <h3 className="flex items-baseline gap-3 pt-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">
                    <span className="text-accent">{String(gi + 1).padStart(2, '0')}</span>
                    {g.group}
                  </h3>
                  <div>
                    <ul className="flex flex-wrap gap-2.5">
                      {g.items.map((t) => {
                        const on = tool === t;
                        return (
                          <li key={t}>
                            <button
                              type="button"
                              onPointerEnter={(e) => e.pointerType === 'mouse' && setTool(t)}
                              onFocus={() => setTool(t)}
                              onClick={() => setTool(t)}
                              aria-pressed={on}
                              className={`border-2 px-4 py-2 text-[1.0625rem] font-semibold tracking-[-0.015em] transition-[transform,box-shadow,background-color,color,border-color] duration-200 ${
                                on
                                  ? '-translate-x-0.5 -translate-y-0.5 border-accent bg-accent text-ink shadow-[4px_4px_0_#EDEBE6]'
                                  : 'border-bone/20 text-bone hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-bone hover:shadow-[4px_4px_0_#FF5A1F]'
                              }`}
                            >
                              {t}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                    {here && (
                      <div className="mt-4 border-l-2 border-accent pl-4 lg:hidden" aria-live="polite">
                        <Where tool={tool} />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
