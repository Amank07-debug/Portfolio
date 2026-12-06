import { useEffect, useRef } from 'react';

/**
 * The name as variable type: each letter widens and thickens as the cursor
 * nears it (Archivo's wdth 62–125 and wght axes), then relaxes back.
 */
export function LiveName({ lines, className = '' }: { lines: string[]; className?: string }) {
  const root = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
    const letters = Array.from(el.querySelectorAll<HTMLSpanElement>('[data-l]'));
    const state = letters.map(() => ({ w: 100, g: 800 }));
    let px = -9999, py = -9999, raf = 0, active = false;
    const move = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      active = true;
    };
    const leave = () => (active = false);
    const tick = () => {
      if (window.scrollY > window.innerHeight) {
        raf = requestAnimationFrame(tick); // off-screen: skip layout reads
        return;
      }
      const rects = letters.map((l) => l.getBoundingClientRect());
      letters.forEach((l, i) => {
        const r = rects[i];
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const k = active ? Math.max(0, 1 - d / 420) : 0;
        const tw = 100 + 25 * k * k;
        const tg = 800 + 100 * k;
        state[i].w += (tw - state[i].w) * 0.12;
        state[i].g += (tg - state[i].g) * 0.12;
        l.style.fontVariationSettings = `'wdth' ${state[i].w.toFixed(1)}, 'wght' ${state[i].g.toFixed(0)}`;
      });
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <h1 ref={root} className={className} aria-label={lines.join(' ')}>
      {lines.map((line) => (
        <span key={line} className="block overflow-hidden pb-[0.04em] lg:mr-[0.2em] lg:inline-block" aria-hidden="true">
          {line.split('').map((ch, i) => (
            <span key={i} data-l className="hero-letter inline-block will-change-transform" style={{ fontVariationSettings: "'wdth' 100, 'wght' 800" }}>
              {ch}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
