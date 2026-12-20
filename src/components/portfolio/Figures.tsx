import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * Illustrated studies of each project (the repo has no screenshots). Each has
 * its own palette, so the three never read as identical cards.
 */

function rand(seed: number) {
  const s = Math.sin(seed * 127.1) * 43758.5453;
  return s - Math.floor(s);
}

/* ───────── TerraVision: heat/AQI grid with a draggable before/after split ───────── */
export function TerraFigure() {
  const [split, setSplit] = useState(0.55);
  const box = useRef<SVGSVGElement>(null);
  const cols = 22;
  const rows = 11;
  const cells = useMemo(
    () =>
      Array.from({ length: cols * rows }, (_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const hot = Math.exp(-(((c - 7) ** 2) / 18 + ((r - 5) ** 2) / 10)) + Math.exp(-(((c - 16) ** 2) / 12 + ((r - 8) ** 2) / 8)) * 0.8;
        const river = Math.abs(r - (6 + Math.sin(c * 0.45) * 2.4)) < 0.7;
        return { c, r, v: Math.min(1, hot + rand(i) * 0.25), river };
      }),
    [],
  );
  const W = 880;
  const H = 440;
  const cw = W / cols;
  const ch = H / rows;
  // The two grids never change; only the clip and the handle follow the pointer.
  const grids = useMemo(() => {
    const ramp = (v: number, after: boolean) => {
      const t = after ? v * 0.55 : v; // after the simulated policy, heat drops
      if (t > 0.75) return '#E2482D';
      if (t > 0.55) return '#F08A3C';
      if (t > 0.35) return '#F2C14E';
      if (t > 0.18) return '#9DBF6B';
      return '#4E8F5A';
    };
    return [false, true].map((after) =>
      cells.map((k) => (
        <rect key={k.c + '-' + k.r} x={k.c * cw + 2} y={k.r * ch + 2} width={cw - 4} height={ch - 4} fill={k.river ? '#2C4A63' : ramp(k.v, after)} opacity={k.river ? 1 : 0.92} />
      )),
    );
  }, [cells, cw, ch]);
  const clamp = (v: number) => Math.min(0.97, Math.max(0.03, v));
  const move = (e: PointerEvent<SVGSVGElement>) => {
    const r = box.current!.getBoundingClientRect();
    setSplit(clamp((e.clientX - r.left) / r.width));
  };
  const key = (e: KeyboardEvent<SVGSVGElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      setSplit((v) => clamp(v + (e.key === 'ArrowLeft' ? -0.05 : 0.05)));
    }
  };

  return (
    <svg
      ref={box}
      viewBox={`0 0 ${W} ${H}`}
      className="h-full w-full cursor-ew-resize touch-pan-y"
      onPointerMove={move}
      onKeyDown={key}
      tabIndex={0}
      role="slider"
      aria-label="TerraVision illustration: before and after comparison. Use the left and right arrow keys to move the divider."
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(split * 100)}
    >
      <rect width={W} height={H} fill="#1B1712" />
      <defs>
        <clipPath id="tv-after">
          <rect x={split * W} y={0} width={W} height={H} />
        </clipPath>
      </defs>
      <g>{grids[0]}</g>
      <g clipPath="url(#tv-after)">{grids[1]}</g>
      <line x1={split * W} y1={0} x2={split * W} y2={H} stroke="#F4EFE6" strokeWidth={2} />
      <g transform={`translate(${split * W} ${H / 2})`}>
        <circle r={20} fill="#F4EFE6" />
        <path d="M -7 -6 L -12 0 L -7 6 M 7 -6 L 12 0 L 7 6" stroke="#1B1712" strokeWidth={2} fill="none" />
      </g>
      <g fontFamily="Geist Mono, monospace" fontSize={13} letterSpacing=".08em" fill="#F4EFE6">
        <text x={22} y={34}>BEFORE</text>
        <text x={W - 22} y={34} textAnchor="end">AFTER · SIMULATED</text>
        <text x={22} y={H - 22} opacity={0.75}>AQI · HEAT · EV · GREEN COVER</text>
      </g>
    </svg>
  );
}

/* ───────── Akhada: topographic map, gym pins, a search radius ───────── */
export function AkhadaFigure() {
  const reduced = usePrefersReducedMotion();
  const contours = useMemo(() => {
    const out: string[] = [];
    const centres = [
      [300, 260],
      [640, 330],
    ];
    centres.forEach(([cx, cy], ci) => {
      for (let k = 1; k <= 9; k++) {
        const r = k * 30;
        let d = '';
        for (let a = 0; a <= 64; a++) {
          const t = (a / 64) * Math.PI * 2;
          const wob = 1 + Math.sin(t * 3 + ci * 2 + k * 0.4) * 0.08 + Math.sin(t * 5 + k) * 0.04;
          const x = cx + Math.cos(t) * r * 1.25 * wob;
          const y = cy + Math.sin(t) * r * 0.8 * wob;
          d += `${a ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
        }
        out.push(d + 'Z');
      }
    });
    return out;
  }, []);
  const pins = [
    [250, 190, true],
    [420, 300, true],
    [330, 380, true],
    [610, 140, false],
    [760, 420, false],
    [120, 430, false],
  ] as const;
  const me = [350, 280];

  return (
    <svg viewBox="0 0 880 520" className="h-full w-full" role="img" aria-label="Illustrated Akhada map with gym pins inside a search radius">
      <rect width={880} height={520} fill="#E6D7BF" />
      <g fill="none" stroke="#B5703F" strokeWidth={1} opacity={0.55}>
        {contours.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <g stroke="#7C5236" strokeWidth={6} fill="none" opacity={0.25} strokeLinecap="round">
        <path d="M -20 470 C 200 400, 380 470, 560 330 S 820 120, 900 90" />
        <path d="M 160 -10 C 220 140, 160 300, 260 540" />
      </g>
      <circle cx={me[0]} cy={me[1]} r={150} fill="#C8553D" fillOpacity={0.09} stroke="#C8553D" strokeWidth={1.5} strokeDasharray="6 7">
        {!reduced && <animate attributeName="r" values="140;158;140" dur="5s" repeatCount="indefinite" />}
      </circle>
      <circle cx={me[0]} cy={me[1]} r={9} fill="#131313" />
      <circle cx={me[0]} cy={me[1]} r={18} fill="none" stroke="#131313" strokeWidth={1.5} />
      {pins.map(([x, y, inside], i) => (
        <g key={i} transform={`translate(${x} ${y})`} opacity={inside ? 1 : 0.4}>
          <path d="M 0 0 C -12 -16 -14 -24 -14 -30 A 14 14 0 1 1 14 -30 C 14 -24 12 -16 0 0 Z" fill={inside ? '#C8553D' : '#7C5236'} stroke="#131313" strokeWidth={1.4} />
          <circle cy={-30} r={5} fill="#E6D7BF" />
        </g>
      ))}
      <g fontFamily="Geist Mono, monospace" fontSize={13} fill="#131313" letterSpacing=".04em">
        <rect x={22} y={22} width={344} height={34} fill="#131313" />
        <text x={36} y={44} fill="#E6D7BF">ST_DWithin(gym.geom, :me, :radius)</text>
        <text x={858} y={498} textAnchor="end" opacity={0.7}>3 GYMS IN RANGE</text>
      </g>
    </svg>
  );
}

/* ───────── NavDrishti: three live channels and alert spikes ───────── */
export function NavFigure() {
  const reduced = usePrefersReducedMotion();
  const K = (Math.PI * 2) / 880; // periodic over one viewport so the scroll loops seamlessly
  const wave = (seed: number, amp: number, spikes: number[]) => {
    let d = '';
    for (let x = 0; x <= 1760; x += 8) {
      const base = Math.sin(x * K * 3 + seed) * amp * 0.35 + Math.sin(x * K * 7 + seed * 2) * amp * 0.25 + (rand((x % 880) + seed * 99) - 0.5) * amp * 0.3;
      const spike = spikes.reduce((s, p) => s + Math.exp(-(((x % 880) - p) ** 2) / 60) * amp * 1.6, 0);
      d += `${x ? 'L' : 'M'}${x} ${(-base - spike).toFixed(1)}`;
    }
    return d;
  };
  const channels = [
    { label: 'SENSOR', y: 130, color: '#8FA2FF', d: wave(1, 40, []) },
    { label: 'MODEL', y: 270, color: '#F4EFE6', d: wave(3, 30, [520]) },
    { label: 'ALERT', y: 410, color: '#7BE0A6', d: wave(5, 14, [528]) },
  ];

  return (
    <svg viewBox="0 0 880 520" className="h-full w-full" role="img" aria-label="Illustrated NavDrishti signal monitor with sensor, model and alert channels">
      <style>{".nav-scroll{animation:nav-scroll 9s linear infinite}@keyframes nav-scroll{to{transform:translateX(-880px)}}@media (prefers-reduced-motion: reduce){.nav-scroll{animation:none}}"}</style>
      <rect width={880} height={520} fill="#0E1230" />
      <g stroke="#2B3CFF" strokeOpacity={0.35} strokeWidth={1}>
        {Array.from({ length: 23 }, (_, i) => (
          <line key={'v' + i} x1={i * 40} y1={0} x2={i * 40} y2={520} />
        ))}
        {Array.from({ length: 14 }, (_, i) => (
          <line key={'h' + i} x1={0} y1={i * 40} x2={880} y2={i * 40} />
        ))}
      </g>
      {channels.map((c) => (
        <g key={c.label} transform={`translate(0 ${c.y})`}>
          <g className="nav-scroll">
            <path d={c.d} fill="none" stroke={c.color} strokeWidth={2} />
          </g>
          <text x={20} y={-56} fontFamily="Geist Mono, monospace" fontSize={12} letterSpacing=".1em" fill={c.color}>
            {c.label}
          </text>
        </g>
      ))}
      <g fontFamily="Geist Mono, monospace" fontSize={13} letterSpacing=".06em">
        <rect x={680} y={22} width={178} height={34} fill="#7BE0A6" />
        <text x={769} y={44} textAnchor="middle" fill="#0E1230">ALERT &lt; 1 S</text>
        <circle cx={30} cy={496} r={5} fill="#7BE0A6">
          {!reduced && <animate attributeName="opacity" values="1;.2;1" dur="1.4s" repeatCount="indefinite" />}
        </circle>
        <text x={44} y={501} fill="#F4EFE6" opacity={0.8}>WEBSOCKET · STREAMING</text>
      </g>
    </svg>
  );
}
