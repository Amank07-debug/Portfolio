import type { ReactNode } from 'react';

/**
 * Consistent chapter opener: number, file name and a big display title.
 * `id` goes on the heading so the section can be labelled by it.
 */
export function ChapterHead({ n, file, title, aside, id }: { n: string; file: string; title: ReactNode; aside?: ReactNode; id: string }) {
  return (
    <header className="grid gap-y-6 border-t pt-5 rule lg:grid-cols-12 lg:gap-x-6" data-reveal>
      <div className="flex items-center gap-3 whitespace-nowrap font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted lg:col-span-12">
        <span className="text-accent">Chapter {n}</span>
        <span aria-hidden="true">·</span>
        <span className="normal-case tracking-normal text-bone-2">{file}</span>
        <span className="h-px flex-1 bg-bone/10" aria-hidden="true" />
      </div>
      <div className="flex items-end gap-4 lg:col-span-8 lg:gap-6">
        <span className="disp outline-text text-[clamp(2.75rem,8vw,7.5rem)] [--stroke:#FF5A1F]" aria-hidden="true">
          {n}
        </span>
        <h2 id={id} className="disp text-[clamp(2.75rem,8vw,7.5rem)]">
          {title}
        </h2>
      </div>
      {aside && <div className="max-w-md self-end text-[1.0625rem] leading-relaxed text-bone-2 lg:col-span-4 lg:pb-2">{aside}</div>}
    </header>
  );
}
