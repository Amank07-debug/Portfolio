import { Canvas } from '@react-three/fiber';
import { useEffect, useState } from 'react';
import { projects } from '../data/content';
import { Dioramas } from '../three/Dioramas';

export function Showcase({ onClose }: { onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const p = projects[index];

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') setIndex((i) => (i + 1) % projects.length);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') setIndex((i) => (i - 1 + projects.length) % projects.length);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);

  return (
    <div className="panel-in absolute inset-0 z-30 grid bg-[#0b0d1a] lg:grid-cols-[16rem_1fr_26rem]" role="dialog" aria-label="Project showcase">
      {/* project list */}
      <nav className="order-2 flex gap-1 overflow-x-auto border-t-2 border-[#f4efe6]/15 p-3 lg:order-1 lg:flex-col lg:border-r-2 lg:border-t-0 lg:p-5">
        <p className="mb-3 hidden font-poster text-3xl lg:block">DEV ROOM</p>
        {projects.map((proj, i) => (
          <button
            key={proj.id}
            onClick={() => setIndex(i)}
            className={`flex shrink-0 items-baseline gap-3 border-2 px-3 py-2 text-left transition ${i === index ? 'border-[#f4efe6] bg-[#f4efe6] text-[#0b0d1a]' : 'border-transparent hover:border-[#f4efe6]/40'}`}
          >
            <span className="font-mono text-[11px]" style={{ color: i === index ? proj.hue : undefined }}>0{i + 1}</span>
            <span className="font-poster text-xl">{proj.title.toUpperCase()}</span>
            {proj.pending && <span className="font-mono text-[9px] uppercase opacity-60">soon</span>}
          </button>
        ))}
      </nav>

      {/* diorama */}
      <div className="relative order-1 min-h-[40vh] lg:order-2">
        <Canvas shadows dpr={[1, 1.75]} camera={{ position: [8, 6, 10], fov: 40 }}>
          <Dioramas projects={projects} index={index} />
        </Canvas>
        <p className="font-poster pointer-events-none absolute bottom-3 left-5 text-[clamp(3rem,9vw,8rem)] leading-none text-[#f4efe6]/10">{String(index + 1).padStart(2, '0')}</p>
        <button onClick={onClose} className="btn-ink absolute right-4 top-4 !py-2">✕ Back to campus</button>
      </div>

      {/* details */}
      <article key={p.id} className="panel-in scrollbar-thin order-3 overflow-y-auto bg-[#f4efe6] p-6 text-[#0b0d1a] lg:border-l-[3px] lg:border-[#0b0d1a]">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: p.hue }}>{p.tagline}</p>
        <h2 className="font-poster mt-1 text-6xl leading-[0.9]">{p.title.toUpperCase()}</h2>
        {p.badge && <p className="mt-3 inline-block -rotate-2 border-2 border-[#c0262f] px-2 py-0.5 font-mono text-[11px] uppercase text-[#c0262f]">{p.badge}</p>}

        {p.pending ? (
          <p className="mt-6 border-2 border-dashed border-[#0b0d1a]/40 p-4 text-sm">
            This project isn't documented in my résumé or this repo yet, so I haven't written anything about it. Details coming soon.
          </p>
        ) : (
          <>
            <div className="mt-6 border-t-2 border-[#0b0d1a] pt-3">
              <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#c0262f]">The problem</p>
              <p>{p.problem}</p>
            </div>
            <div className="mt-5 border-t-2 border-[#0b0d1a] pt-3">
              <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#c0262f]">What I built</p>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">{p.points!.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="mt-5 border-t-2 border-[#0b0d1a] pt-3">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#c0262f]">Stack</p>
              <div className="flex flex-wrap gap-1.5">{p.tech!.map((t) => <span key={t} className="border-2 border-[#0b0d1a] bg-white px-2 py-0.5 text-sm">{t}</span>)}</div>
            </div>
            <a href={p.github} target="_blank" rel="noreferrer" className="btn-ink mt-6">GitHub ↗</a>
          </>
        )}
        <p className="mt-8 font-mono text-[10px] uppercase tracking-wider opacity-60">← → to switch projects · Esc to leave</p>
      </article>
    </div>
  );
}
