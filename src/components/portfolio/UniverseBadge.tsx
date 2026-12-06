import { Link } from 'react-router-dom';

/** Small rotating badge that opens Amanverse (the 3D campus) at "/". */
export function UniverseBadge({ size = 96, dark = false }: { size?: number; dark?: boolean }) {
  const ink = dark ? '#EEEBE4' : '#131313';
  return (
    <Link to="/" className="group relative inline-grid place-items-center" style={{ width: size, height: size }} aria-label="Explore my universe: open Amanverse, my 3D campus" data-cursor="Enter ↗">
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="ub-circle" d="M 50 50 m -38 0 a 38 38 0 1 1 76 0 a 38 38 0 1 1 -76 0" />
        </defs>
        <text fontFamily="IBM Plex Mono, monospace" fontSize="8.6" letterSpacing="2.2" fill={ink}>
          <textPath href="#ub-circle">EXPLORE MY UNIVERSE ↗ AMANVERSE ·</textPath>
        </text>
      </svg>
      <svg viewBox="0 0 40 40" className="h-[38%] w-[38%] transition-transform duration-500 group-hover:rotate-[24deg] group-hover:scale-110">
        <circle cx="20" cy="20" r="11" fill="#2B3CFF" />
        <ellipse cx="20" cy="20" rx="18" ry="5.5" fill="none" stroke={ink} strokeWidth="1.6" transform="rotate(-20 20 20)" />
        <circle cx="16" cy="16" r="3" fill="#EEEBE4" opacity=".7" />
      </svg>
    </Link>
  );
}
