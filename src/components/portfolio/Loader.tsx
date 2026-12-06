import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';

const LINES = ['resolving dependencies', 'compiling /portfolio', 'drawing the workbench', 'ready'];

/**
 * A short, instrument-like boot sequence. It runs once per session, can be
 * skipped with a click or key, and never runs for reduced motion.
 */
export function Loader({ onDone }: { onDone: () => void }) {
  const skip = typeof window !== 'undefined' && (sessionStorage.getItem('pf-booted') === '1' || window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [show, setShow] = useState(!skip);
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [line, setLine] = useState(0);

  useEffect(() => {
    if (skip) {
      onDone();
      return;
    }
    const n = { v: 0 };
    const finish = () => {
      sessionStorage.setItem('pf-booted', '1');
      gsap.to(root.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.9,
        ease: 'expo.inOut',
        onStart: onDone,
        onComplete: () => setShow(false),
      });
    };
    const tl = gsap.timeline({ onComplete: finish });
    tl.to(n, {
      v: 100,
      duration: 1.7,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (count.current) count.current.textContent = String(Math.round(n.v)).padStart(3, '0');
        setLine(Math.min(LINES.length - 1, Math.floor((n.v / 100) * LINES.length)));
      },
    });
    tl.fromTo('.ld-ring', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.7, ease: 'power2.inOut' }, 0);
    const skipNow = () => tl.progress(1);
    window.addEventListener('keydown', skipNow, { once: true });
    window.addEventListener('pointerdown', skipNow, { once: true });
    return () => {
      tl.kill();
      window.removeEventListener('keydown', skipNow);
      window.removeEventListener('pointerdown', skipNow);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!show) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-char text-bone" style={{ clipPath: 'inset(0 0 0% 0)' }} aria-hidden="true">
      <svg width="190" height="190" viewBox="0 0 190 190" className="mb-8">
        <circle cx="95" cy="95" r="80" fill="none" stroke="#EEEBE4" strokeOpacity=".15" />
        <circle className="ld-ring" cx="95" cy="95" r="80" fill="none" stroke="#2B3CFF" strokeWidth="2" pathLength={1} strokeDasharray="1" transform="rotate(-90 95 95)" />
        {Array.from({ length: 60 }, (_, i) => (
          <line key={i} x1="95" y1="6" x2="95" y2={i % 5 ? 10 : 15} stroke="#EEEBE4" strokeOpacity={i % 5 ? 0.3 : 0.7} transform={`rotate(${i * 6} 95 95)`} />
        ))}
        <path d="M 95 70 V 120 M 70 95 H 120" stroke="#EEEBE4" strokeOpacity=".5" />
        <text x="95" y="150" textAnchor="middle" fill="#EEEBE4" fontFamily="Archivo" fontWeight="800" fontSize="15" letterSpacing="2">AK</text>
      </svg>
      <p className="font-plex text-sm tracking-[0.2em]">
        [<span ref={count}>000</span>]
      </p>
      <p className="mt-3 font-plex text-[11px] uppercase tracking-[0.14em] text-bone/50">{LINES[line]}…</p>
      <p className="absolute bottom-6 font-plex text-[10px] uppercase tracking-[0.14em] text-bone/30">Click to skip</p>
    </div>
  );
}
