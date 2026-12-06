import { useEffect, useRef, type MouseEvent } from 'react';
import { buildings, locations, roads, WORLD_HALF } from '../data/campus';
import { runtime } from '../state/runtime';
import { useWorld } from '../state/store';

const SIZE = 168;

/** 2D map redrawn each frame from the shared layout and the live player position. */
export function Minimap() {
  const ref = useRef<HTMLCanvasElement>(null);
  const travelTo = useWorld((s) => s.travelTo);

  useEffect(() => {
    const canvas = ref.current!;
    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    const ctx = canvas.getContext('2d')!;
    ctx.scale(dpr, dpr);
    const s = SIZE / (WORLD_HALF * 2 + 8);
    const X = (x: number) => SIZE / 2 + x * s;
    const Z = (z: number) => SIZE / 2 + z * s;
    let raf = 0;

    const draw = (time: number) => {
      ctx.fillStyle = '#1d3320';
      ctx.fillRect(0, 0, SIZE, SIZE);
      ctx.fillStyle = '#2c5228';
      ctx.fillRect(X(-13), Z(-13), 26 * s, 26 * s);
      for (const r of roads) {
        ctx.fillStyle = r.kind === 'road' ? '#0e1122' : '#8f7d5f';
        ctx.fillRect(X(r.x - r.w / 2), Z(r.z - r.d / 2), r.w * s, r.d * s);
      }
      for (const b of buildings) {
        ctx.fillStyle = b.dev ? '#c0262f' : '#c9a47e';
        ctx.fillRect(X(b.pos[0] - b.size[0] / 2), Z(b.pos[1] - b.size[2] / 2), b.size[0] * s, b.size[2] * s);
        ctx.strokeStyle = '#0b0d1a';
        ctx.lineWidth = 1;
        ctx.strokeRect(X(b.pos[0] - b.size[0] / 2), Z(b.pos[1] - b.size[2] / 2), b.size[0] * s, b.size[2] * s);
      }
      const visited = useWorld.getState().visited;
      for (const l of locations) {
        ctx.beginPath();
        ctx.arc(X(l.trigger[0]), Z(l.trigger[1]), 3, 0, Math.PI * 2);
        ctx.fillStyle = visited.includes(l.id) ? '#6f7891' : '#2f7bff';
        ctx.fill();
        ctx.strokeStyle = '#f4efe6';
        ctx.stroke();
      }
      // player arrow
      const p = runtime.player;
      ctx.save();
      ctx.translate(X(p.x), Z(p.z));
      ctx.rotate(-p.face + Math.PI);
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.lineTo(4.5, 4.5);
      ctx.lineTo(0, 2);
      ctx.lineTo(-4.5, 4.5);
      ctx.closePath();
      ctx.fillStyle = '#ff3b47';
      ctx.fill();
      ctx.strokeStyle = '#f4efe6';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
      // sonar pulse
      const pulse = (time / 1400) % 1;
      ctx.beginPath();
      ctx.arc(X(p.x), Z(p.z), 4 + pulse * 14, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,59,71,${1 - pulse})`;
      ctx.stroke();
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onClick = (e: MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const s = SIZE / (WORLD_HALF * 2 + 8);
    const x = (e.clientX - rect.left - SIZE / 2) / s;
    const z = (e.clientY - rect.top - SIZE / 2) / s;
    let best = locations[0];
    for (const l of locations) if (Math.hypot(l.trigger[0] - x, l.trigger[1] - z) < Math.hypot(best.trigger[0] - x, best.trigger[1] - z)) best = l;
    if (Math.hypot(best.trigger[0] - x, best.trigger[1] - z) < 14) travelTo(best.id);
  };

  return (
    <div className="relative border-2 border-[#0b0d1a] shadow-[4px_4px_0_#c0262f]">
      <canvas ref={ref} style={{ width: SIZE, height: SIZE }} className="block cursor-crosshair" onClick={onClick} title="Click a blue marker to fast-travel" />
      <span className="hud-chip absolute left-1 top-1 px-1">N ↑</span>
    </div>
  );
}
