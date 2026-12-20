import { Link } from 'react-router-dom';
import { profile } from '@/data/portfolio';
import { locations } from '../data/campus';
import { useWorld } from '../state/store';

export function Menu() {
  const menu = useWorld((s) => s.menu);
  const setMenu = useWorld((s) => s.setMenu);
  const travelTo = useWorld((s) => s.travelTo);
  const openPanel = useWorld((s) => s.openPanel);
  const visited = useWorld((s) => s.visited);
  if (!menu) return null;

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#070a1f]/70 p-4" onClick={() => setMenu(false)}>
      <div className="comic panel-in w-full max-w-3xl" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Quick travel">
        <header className="flex items-center justify-between bg-[#0b0d1a] px-5 py-3 text-[#f4efe6]">
          <p className="font-poster text-3xl">PAUSED · QUICK TRAVEL</p>
          <button className="hud-key !h-8 hover:bg-[#c0262f]" onClick={() => setMenu(false)} aria-label="Resume">✕</button>
        </header>
        <div className="grid gap-px bg-[#0b0d1a] sm:grid-cols-2">
          {locations.map((l, i) => (
            <div key={l.id} className="flex items-center justify-between gap-3 bg-[#f4efe6] p-4">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#c0262f]">0{i + 1} · {l.status}{visited.includes(l.id) ? ' · visited' : ''}</p>
                <p className="font-poster truncate text-xl">{l.name.toUpperCase()}</p>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button className="btn-ink !px-2.5 !py-1.5" onClick={() => travelTo(l.id)} title="Walk there instantly">Go</button>
                <button className="btn-ink !px-2.5 !py-1.5" onClick={() => openPanel(l.id)} title="Open without walking">Open</button>
              </div>
            </div>
          ))}
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t-[3px] border-[#0b0d1a] px-5 py-4">
          <div className="flex flex-wrap gap-2">
            <Link to="/portfolio" className="btn-ink btn-red">Recruiter view →</Link>
            <a href={profile.resumePath} download className="btn-ink">Résumé ↓</a>
            <a href={`mailto:${profile.email}`} className="btn-ink">Email me</a>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-wider">WASD move · Shift sprint · Space jump · E interact · drag look</p>
        </footer>
      </div>
    </div>
  );
}
