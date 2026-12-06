import { useState } from 'react';
import { stack, usedIn } from '@/data/site';

export default function Skills() {
  const [tool, setTool] = useState<string | null>(null);
  const where = tool ? usedIn(tool) : [];

  return (
    <section id="stack" className="relative border-t rule py-28 md:py-40">
      <div className="wrap grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="meta">05 · Stack</p>
            <h2 className="mt-6 text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[0.95]" data-split>
              <span className="it">Tools, and where I</span> <span className="disp tracking-[-0.04em]">USED THEM</span>
            </h2>
            <div className="mt-10 min-h-[8.5rem] border-l-2 border-cobalt pl-5" aria-live="polite">
              {tool ? (
                <>
                  <p className="text-3xl font-bold tracking-tight">{tool}</p>
                  <p className="meta mt-3">{where.length ? 'Used in' : 'Coursework & everyday work'}</p>
                  {where.length > 0 && <p className="it mt-1 text-xl">{where.join(', ')}</p>}
                </>
              ) : (
                <p className="it text-xl text-smoke">Hover or tap a tool to see where it showed up.</p>
              )}
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8">
          {stack.map((g) => (
            <div key={g.group} className="grid gap-3 border-t rule py-7 sm:grid-cols-[9rem_1fr]" data-fade>
              <p className="meta pt-2">{g.group}</p>
              <ul className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                {g.items.map((t, i) => (
                  <li key={t} className="flex items-baseline">
                    <button
                      onPointerEnter={() => setTool(t)}
                      onFocus={() => setTool(t)}
                      onClick={() => setTool(t)}
                      className={`text-[clamp(1.5rem,2.8vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em] transition-[color,font-variation-settings] duration-300 ${tool === t ? 'text-cobalt [font-variation-settings:"wdth"_118]' : 'hover:text-cobalt'}`}
                    >
                      {t}
                    </button>
                    {i < g.items.length - 1 && <span className="ml-2 text-smoke/60">/</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
