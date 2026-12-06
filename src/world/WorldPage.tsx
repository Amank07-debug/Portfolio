import { lazy, Suspense, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { bindKeyboard } from './state/runtime';
import { useWorld } from './state/store';
import { HUD } from './ui/HUD';
import { Intro } from './ui/Intro';
import { Menu } from './ui/Menu';
import { Panel } from './ui/Panel';
import { TouchControls } from './ui/TouchControls';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './ui/world.css';

const Experience = lazy(() => import('./three/Experience'));

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

function Fallback() {
  return (
    <div className="world-root grid place-items-center p-6">
      <div className="comic max-w-md p-6">
        <p className="font-poster text-4xl">NO 3D ON THIS DEVICE</p>
        <p className="mt-3">Your browser doesn't support WebGL, so the campus can't load. Everything is in the regular portfolio.</p>
        <Link to="/portfolio" className="btn-ink mt-5">Open portfolio →</Link>
      </div>
    </div>
  );
}

export default function WorldPage() {
  const reduced = usePrefersReducedMotion();
  const phase = useWorld((s) => s.phase);
  const webgl = useMemo(hasWebGL, []);
  const touch = useMemo(() => window.matchMedia('(pointer: coarse)').matches, []);
  const lowPower = useMemo(() => touch || (navigator.hardwareConcurrency ?? 8) <= 4, [touch]);

  useEffect(() => {
    document.title = 'Amanverse · Aman Kumar';
    const unbind = bindKeyboard();
    const keys = (e: KeyboardEvent) => {
      const s = useWorld.getState();
      if (e.code === 'Escape') {
        if (s.panel) s.closePanel();
        else if (s.phase === 'playing') s.setMenu(!s.menu);
      } else if (e.code === 'KeyM' && s.phase === 'playing' && !s.panel) {
        s.setMenu(!s.menu);
      } else if (e.code === 'KeyE' && s.phase === 'playing' && !s.panel && !s.menu && s.nearby) {
        s.openPanel(s.nearby);
      } else if (e.code === 'Enter' && s.phase === 'intro') {
        s.setPhase('playing');
      }
    };
    window.addEventListener('keydown', keys);
    return () => {
      unbind();
      window.removeEventListener('keydown', keys);
      document.title = 'Aman Kumar — Software & Data Products';
    };
  }, []);

  if (!webgl) return <Fallback />;

  return (
    <div className="world-root">
      <Suspense fallback={null}>
        <Experience reduced={reduced} lowPower={lowPower} />
      </Suspense>
      {phase === 'loading' && (
        <div className="absolute inset-0 z-[15] grid place-items-center bg-[#070a1f]">
          <p className="font-poster animate-pulse text-3xl tracking-wide">LOADING CAMPUS…</p>
        </div>
      )}
      <Intro />
      {phase === 'playing' && (
        <>
          <HUD touch={touch} />
          {touch && <TouchControls />}
          <Panel />
          <Menu />
        </>
      )}
    </div>
  );
}
