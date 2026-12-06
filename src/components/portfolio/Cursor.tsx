import { useEffect, useRef, useState } from 'react';

/** Dot that eases after the pointer and grows into a label over [data-cursor] elements. */
export function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor]');
      setLabel(t ? t.dataset.cursor ?? '' : '');
    };
    const tick = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      if (el.current) el.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={el} className={`cursor ${label ? 'has-label' : ''}`} aria-hidden="true">
      <div className="cursor-dot">
        <span className="cursor-label">{label}</span>
      </div>
    </div>
  );
}
