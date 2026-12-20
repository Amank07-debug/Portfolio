import { useRef, useState, type PointerEvent } from 'react';
import { runtime } from '../state/runtime';
import { useWorld } from '../state/store';

/** Left thumb: virtual joystick. Right side: drag to look (handled by the camera), buttons. */
export function TouchControls() {
  const base = useRef<HTMLDivElement>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const nearby = useWorld((s) => s.nearby);
  const openPanel = useWorld((s) => s.openPanel);

  const update = (e: PointerEvent) => {
    const r = base.current!.getBoundingClientRect();
    let x = e.clientX - (r.left + r.width / 2);
    let y = e.clientY - (r.top + r.height / 2);
    const len = Math.hypot(x, y);
    const max = r.width / 2;
    if (len > max) {
      x = (x / len) * max;
      y = (y / len) * max;
    }
    setKnob({ x, y });
    runtime.input.x = x / max;
    runtime.input.z = -y / max;
    runtime.input.sprint = len > max * 0.95;
  };
  const end = () => {
    setKnob({ x: 0, y: 0 });
    runtime.input.x = runtime.input.z = 0;
    runtime.input.sprint = false;
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      <div
        ref={base}
        className="pointer-events-auto absolute bottom-8 left-6 h-32 w-32 rounded-full border-2 border-[#f4efe6]/50 bg-[#0b0d1a]/50"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          update(e);
        }}
        onPointerMove={(e) => e.buttons && update(e)}
        onPointerUp={end}
        onPointerCancel={end}
      >
        <div className="absolute left-1/2 top-1/2 h-14 w-14 rounded-full border-2 border-[#0b0d1a] bg-[#c0262f]" style={{ transform: `translate(calc(-50% + ${knob.x}px), calc(-50% + ${knob.y}px))` }} />
      </div>
      <div className="pointer-events-auto absolute bottom-10 right-6 flex flex-col items-end gap-3">
        {nearby && (
          <button className="h-16 w-16 rounded-full border-2 border-[#0b0d1a] bg-[#f4efe6] font-poster text-2xl text-[#0b0d1a]" onClick={() => openPanel(nearby)}>E</button>
        )}
        <button className="h-16 w-16 rounded-full border-2 border-[#f4efe6]/60 bg-[#0b0d1a]/70 font-mono text-xs uppercase" onPointerDown={() => (runtime.input.jump = true)}>Jump</button>
      </div>
    </div>
  );
}
