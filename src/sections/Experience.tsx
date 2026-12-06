import { roles } from '@/data/site';

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-40">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8">
          <p className="meta col-span-12 md:col-span-3">04 · Experience</p>
          <h2 className="col-span-12 text-[clamp(2.4rem,5.4vw,5.4rem)] leading-[0.95] md:col-span-9" data-split>
            <span className="disp tracking-[-0.04em]">WHERE</span> <span className="it">I've been doing the work</span>
          </h2>
        </div>

        <ol className="mt-20 border-t border-char">
          {roles.map((r, i) => (
            <li key={r.org} className="group relative grid grid-cols-12 gap-x-6 gap-y-4 border-b rule py-10" data-fade>
              <span className="absolute left-0 top-[-1px] h-[2px] w-full origin-left scale-x-0 bg-cobalt transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-x-100" />
              <div className="col-span-12 flex items-baseline gap-4 md:col-span-3">
                <span className="font-plex text-[11px] text-smoke">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-plex text-xs uppercase tracking-[0.06em]">{r.period ?? 'Internship'}</span>
              </div>
              <div className="col-span-12 md:col-span-4">
                <h3 className="text-[1.65rem] font-bold leading-tight tracking-[-0.02em] transition-[font-variation-settings] duration-500 [font-variation-settings:'wdth'_92] group-hover:[font-variation-settings:'wdth'_110]">{r.role}</h3>
                <p className="it mt-1 text-lg text-smoke">{r.org}</p>
              </div>
              <div className="col-span-12 md:col-span-5">
                <ul className="space-y-2 leading-relaxed text-char/80">
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="mt-4 font-plex text-[11px] uppercase tracking-[0.06em] text-smoke">{r.tags.join(' / ')}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
