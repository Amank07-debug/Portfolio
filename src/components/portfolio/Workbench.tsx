import { useEffect, useRef, type ReactNode } from 'react';

/**
 * An isometric technical drawing of a builder's desk. Geometry is real
 * isometric projection, so faces and the text printed on them line up.
 * World units: x to the right-back, y to the left-front, z up.
 */
const S = 5.6;
const C30 = 0.8660254;
const P = (x: number, y: number, z: number) => [(x - y) * C30 * S, (x + y) * 0.5 * S - z * S] as const;
const pts = (...p: (readonly [number, number])[]) => p.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ');

const FILL = { top: '#F4F1EB', left: '#DAD5CA', right: '#E6E2D8', ink: '#131313', cobalt: '#2B3CFF' };

/** Box with its three visible faces (top, +x side, +y side). */
function Box({ x, y, z, w, d, h, tone = 1 }: { x: number; y: number; z: number; w: number; d: number; h: number; tone?: number }) {
  const t = [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const r = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)];
  const l = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const shade = (c: string) => (tone === 1 ? c : tone === 2 ? '#2A2A2A' : c);
  return (
    <g className="wb-face">
      <polygon points={pts(...r)} fill={shade(FILL.right)} />
      <polygon points={pts(...l)} fill={shade(FILL.left)} />
      <polygon points={pts(...t)} fill={tone === 2 ? '#1E1E1E' : FILL.top} />
      <polygon className="wb-stroke" points={pts(...r)} fill="none" />
      <polygon className="wb-stroke" points={pts(...l)} fill="none" />
      <polygon className="wb-stroke" points={pts(...t)} fill="none" />
    </g>
  );
}

/** SVG matrix that maps local 2D drawing space onto a plane of the scene. */
const onTop = (x: number, y: number, z: number, f = 0.1) => {
  const [ox, oy] = P(x, y, z);
  return `matrix(${C30 * S * f} ${0.5 * S * f} ${-C30 * S * f} ${0.5 * S * f} ${ox} ${oy})`;
};
const onFront = (x: number, y: number, z: number, f = 0.1) => {
  const [ox, oy] = P(x, y, z);
  return `matrix(${C30 * S * f} ${0.5 * S * f} 0 ${S * f} ${ox} ${oy})`;
};

function Callout({ from, to, tag, title, note, align = 'start' }: { from: readonly [number, number]; to: [number, number]; tag: string; title: string; note: string; align?: 'start' | 'end' }) {
  const [fx, fy] = from;
  const [tx, ty] = to;
  const elbow = [tx, fy + (ty - fy) * 0.0] as const;
  return (
    <g className="wb-callout" data-depth="0">
      <circle cx={fx} cy={fy} r={3.2} fill={FILL.cobalt} />
      <polyline className="wb-stroke wb-thin" points={pts(from, [elbow[0] + (align === 'start' ? -18 : 18), fy], [tx, ty])} fill="none" />
      <text x={tx} y={ty - 22} textAnchor={align} className="wb-tag">{tag}</text>
      <text x={tx} y={ty - 6} textAnchor={align} className="wb-title">{title}</text>
      <text x={tx} y={ty + 10} textAnchor={align} className="wb-note">{note}</text>
    </g>
  );
}

function Layer({ depth, children }: { depth: number; children: ReactNode }) {
  return (
    <g data-depth={depth} className="wb-layer">
      {children}
    </g>
  );
}

export function Workbench({ className = '' }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);

  // Gentle parallax: layers drift by their depth as the cursor moves.
  useEffect(() => {
    const el = svg.current;
    if (!el || window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
    const layers = Array.from(el.querySelectorAll<SVGGElement>('.wb-layer'));
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    };
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      layers.forEach((l) => {
        const d = Number(l.dataset.depth);
        l.setAttribute('transform', `translate(${(cx * d * 14).toFixed(2)} ${(cy * d * 10).toFixed(2)})`);
      });
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, []);

  const mug = { c: P(88, 12, 0), t: P(88, 12, 10), rx: 5 * S * 1.2247, ry: 5 * S * 0.7071 };
  const pinBase = P(16, 15, 0.8);
  const pinTop = P(16, 15, 10);

  return (
    <svg ref={svg} viewBox="-340 -70 920 600" className={className} role="img" aria-label="Line drawing of a desk with a laptop showing code, a Raspberry Pi, a notebook with a database schema, a map tile with a location pin, and a mug.">
      <style>{`
        .wb-stroke { stroke: ${FILL.ink}; stroke-width: 1.15; stroke-linejoin: round; stroke-linecap: round; vector-effect: non-scaling-stroke; }
        .wb-thin { stroke-width: .8; }
        .wb-tag { font: 500 10px 'IBM Plex Mono', monospace; letter-spacing: .08em; fill: ${FILL.cobalt}; }
        .wb-title { font: italic 300 17px Newsreader, Georgia, serif; fill: ${FILL.ink}; }
        .wb-note { font: 400 10px 'IBM Plex Mono', monospace; letter-spacing: .04em; fill: #77736b; text-transform: uppercase; }
        .wb-code { font: 500 21px 'IBM Plex Mono', monospace; }
        .wb-hand { font: italic 400 30px Newsreader, Georgia, serif; fill: ${FILL.ink}; }
        .wb-steam { stroke-dasharray: 4 6; animation: wb-steam 2.6s linear infinite; }
        @keyframes wb-steam { to { stroke-dashoffset: -40; } }
        @media (prefers-reduced-motion: reduce) { .wb-steam { animation: none; } }
      `}</style>

      {/* drafting grid + registration marks */}
      <g opacity=".5" data-depth="0">
        {[-300, 520].map((x) => [-40, 500].map((y) => (
          <g key={`${x}${y}`} className="wb-stroke wb-thin" fill="none">
            <line x1={x - 10} y1={y} x2={x + 10} y2={y} />
            <line x1={x} y1={y - 10} x2={x} y2={y + 10} />
            <circle cx={x} cy={y} r={5} />
          </g>
        )))}
      </g>

      <Layer depth={0.4}>
        {/* desk slab */}
        <Box x={0} y={0} z={-4} w={100} d={60} h={4} />
        {/* cable from the Pi, over the front edge */}
        <path className="wb-stroke" fill="none" d={`M ${pts(P(96, 41, 0.6))} C ${pts(P(104, 46, 0))} ${pts(P(96, 58, 0))} ${pts(P(90, 60, 0))} S ${pts(P(86, 60, -10))} ${pts(P(88, 60, -16))}`} />
      </Layer>

      <Layer depth={0.7}>
        {/* map tile with contours, search radius and pin */}
        <Box x={6} y={6} z={0} w={20} d={18} h={0.8} />
        <g transform={onTop(6, 6, 0.8)} className="wb-stroke wb-thin" fill="none">
          {[18, 36, 54, 72].map((r, i) => (
            <path key={r} d={`M ${100 - r} 90 C ${100 - r} ${90 - r * 0.9}, ${100 + r * 1.1} ${90 - r}, ${100 + r} ${90 + i * 3} S ${100 - r * 0.6} ${90 + r * 1.05}, ${100 - r} 90`} />
          ))}
          <path d="M 0 150 C 60 130, 120 168, 200 140" />
        </g>
        <ellipse cx={pinBase[0]} cy={pinBase[1]} rx={6 * S * 1.2247} ry={6 * S * 0.7071} fill="none" stroke={FILL.cobalt} strokeWidth={1} strokeDasharray="3 4" />
        <line className="wb-stroke" x1={pinBase[0]} y1={pinBase[1]} x2={pinTop[0]} y2={pinTop[1]} />
        <circle cx={pinTop[0]} cy={pinTop[1] - 6} r={8} fill={FILL.cobalt} stroke={FILL.ink} strokeWidth={1.15} />
        <circle cx={pinTop[0]} cy={pinTop[1] - 6} r={2.6} fill={FILL.top} />

        {/* notebook with a schema sketch */}
        <Box x={8} y={30} z={0} w={28} d={22} h={1.4} />
        <g transform={onTop(8, 30, 1.4)}>
          <line x1={14} y1={0} x2={14} y2={220} className="wb-stroke wb-thin" stroke="#c9564b" />
          <text x={34} y={42} className="wb-hand">schema v3</text>
          {[
            [40, 70, 'users'],
            [150, 70, 'gyms'],
            [95, 150, 'plans'],
          ].map(([x, y, t]) => (
            <g key={t as string}>
              <rect x={x as number} y={y as number} width={78} height={44} fill="none" className="wb-stroke wb-thin" />
              <text x={(x as number) + 8} y={(y as number) + 29} className="wb-hand" style={{ fontSize: 22 }}>{t}</text>
            </g>
          ))}
          <path d="M 118 92 L 150 92 M 79 114 L 110 150 M 189 114 L 160 150" className="wb-stroke wb-thin" fill="none" stroke={FILL.cobalt} />
        </g>
      </Layer>

      <Layer depth={1}>
        {/* laptop: screen first (it sits behind the base) */}
        <Box x={40} y={16.6} z={1.6} w={36} d={1.4} h={24.5} tone={2} />
        <g transform={onFront(41.6, 18, 24.4)}>
          <rect x={0} y={0} width={328} height={214} fill="#151821" />
          {[
            ['def build(idea):', '#8fa2ff', 0],
            ['  while not shipped:', '#e8e4dc', 0],
            ['    prototype()', '#e8e4dc', 0],
            ['    test(); learn()', '#e8e4dc', 0],
            ['  return product', '#8fa2ff', 0],
            ['', '', 0],
            ['>>> build("next")', '#7be0a6', 1],
          ].map(([t, c, cursor], i) => (
            <text key={i} x={14} y={34 + i * 27} className="wb-code" fill={c as string}>
              {t}
              {cursor ? <tspan className="blink">▌</tspan> : null}
            </text>
          ))}
        </g>
        <Box x={40} y={18} z={0} w={36} d={24} h={1.6} />
        <g transform={onTop(40, 18, 1.6)} className="wb-stroke wb-thin" fill="none">
          {Array.from({ length: 4 }, (_, r) =>
            Array.from({ length: 12 }, (_, c) => <rect key={`${r}-${c}`} x={22 + c * 26.5} y={22 + r * 25} width={20} height={19} rx={2} />),
          )}
          <rect x={122} y={140} width={116} height={78} rx={4} />
        </g>
      </Layer>

      <Layer depth={1.25}>
        {/* Raspberry Pi */}
        <Box x={80} y={33} z={0} w={16} d={12} h={0.7} />
        <g transform={onTop(80, 33, 0.7)}>
          {Array.from({ length: 20 }, (_, i) => (
            <circle key={i} cx={14 + i * 6.8} cy={10 + (i % 2) * 6} r={1.8} fill={FILL.ink} />
          ))}
          <text x={18} y={100} className="wb-hand" style={{ fontSize: 18 }}>pi</text>
        </g>
        <Box x={84} y={37} z={0.7} w={4.5} h={0.9} d={4.5} />
        <Box x={92.5} y={34.5} z={0.7} w={3.5} d={3.2} h={2.4} />
        <Box x={92.5} y={39.8} z={0.7} w={3.5} d={3.2} h={2.4} />

        {/* mug with steam */}
        <path
          d={`M ${mug.t[0] - mug.rx} ${mug.t[1]} L ${mug.c[0] - mug.rx} ${mug.c[1]} A ${mug.rx} ${mug.ry} 0 0 0 ${mug.c[0] + mug.rx} ${mug.c[1]} L ${mug.t[0] + mug.rx} ${mug.t[1]}`}
          fill={FILL.left}
          className="wb-stroke"
        />
        <path d={`M ${mug.t[0] + mug.rx - 2} ${mug.t[1] + 14} c 22 -2 24 30 0 34`} fill="none" className="wb-stroke" strokeWidth={5} />
        <ellipse cx={mug.t[0]} cy={mug.t[1]} rx={mug.rx} ry={mug.ry} fill={FILL.top} className="wb-stroke" />
        <ellipse cx={mug.t[0]} cy={mug.t[1] + 2} rx={mug.rx * 0.82} ry={mug.ry * 0.78} fill="#3a2c22" />
        {[-10, 6].map((dx, i) => (
          <path key={dx} className="wb-steam" stroke={FILL.ink} strokeWidth={1} fill="none" style={{ animationDelay: `${i * 0.7}s` }} d={`M ${mug.t[0] + dx} ${mug.t[1] - 10} c -8 -12 8 -20 0 -32 s 8 -20 0 -34`} />
        ))}
      </Layer>

      {/* callouts */}
      <Callout from={P(58, 17, 25.5)} to={[300, -12]} tag="A" title="Laptop" note="Most of the work happens here" />
      <Callout from={P(90, 39, 1.2)} to={[420, 420]} tag="B" title="Raspberry Pi" note="NavDrishti's edge box" />
      <Callout from={P(24, 44, 1.4)} to={[-150, 330]} tag="C" title="Notebook" note="Schemas get drawn first" align="end" />
      <Callout from={[pinTop[0], pinTop[1] - 6]} to={[-130, -24]} tag="D" title="A map, always" note="Akhada and TerraVision live on one" align="end" />

      {/* title block */}
      <g data-depth="0" transform="translate(-320 452)">
        <rect width={214} height={58} fill="none" className="wb-stroke wb-thin" />
        <line x1={0} y1={22} x2={214} y2={22} className="wb-stroke wb-thin" />
        <line x1={128} y1={22} x2={128} y2={58} className="wb-stroke wb-thin" />
        <text x={10} y={15} className="wb-note" style={{ fill: FILL.ink }}>Workbench · drawn by A. Kumar</text>
        <text x={10} y={44} className="wb-note">USICT, Delhi</text>
        <text x={138} y={44} className="wb-note">Sheet 01/06</text>
      </g>
    </svg>
  );
}
