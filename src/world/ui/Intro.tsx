import { Link } from 'react-router-dom';
import { useWorld } from '../state/store';

export function Intro() {
  const phase = useWorld((s) => s.phase);
  const setPhase = useWorld((s) => s.setPhase);
  const open = phase !== 'playing';

  return (
    <>
      <div className="letterbox top-0" style={{ transform: open ? 'none' : 'translateY(-100%)' }} />
      <div className="letterbox bottom-0" style={{ transform: open ? 'none' : 'translateY(100%)' }} />
      {open && (
        <div className="absolute inset-0 z-10 flex flex-col justify-between px-6 py-[13vh] sm:px-12">
          <div className="flex items-start justify-between">
            <p className="hud-chip px-2 py-1">Amanverse · Ep. 01</p>
            <p className="hud-chip hidden px-2 py-1 sm:block">GGSIPU · Sector 16C, Dwarka</p>
          </div>

          <div className="max-w-5xl">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#ff9a6b]">AI / Full Stack / Creative Technology</p>
            <h1 className="font-poster text-[clamp(4rem,14vw,12rem)] leading-[0.82] text-[#f4efe6] [text-shadow:6px_6px_0_#c0262f]">
              AMAN
              <br />
              KUMAR
            </h1>
            <p className="mt-6 max-w-md text-lg text-[#f4efe6]/85">Building things that shouldn't exist yet.</p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button className="btn-ink btn-red text-base" disabled={phase === 'loading'} onClick={() => setPhase('playing')}>
                {phase === 'loading' ? 'Loading campus…' : 'Enter my universe ▸'}
              </button>
              <Link to="/portfolio" className="font-mono text-xs uppercase tracking-[0.1em] text-[#f4efe6]/80 underline-offset-4 hover:underline">
                Skip to portfolio →
              </Link>
            </div>
          </div>

          <p className="hud-chip w-max px-2 py-1 text-[#f4efe6]/70">WASD to move · drag to look · E to interact</p>
        </div>
      )}
    </>
  );
}
