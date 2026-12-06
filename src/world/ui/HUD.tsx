import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildings, locationById, locations } from '../data/campus';
import { profile } from '@/data/portfolio';
import { useWorld } from '../state/store';
import { AvatarSvg } from './AvatarSvg';
import { Minimap } from './Minimap';

function HoverCard() {
  const hover = useWorld((s) => s.hover);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!box.current) return;
      const flip = e.clientX > window.innerWidth - 340;
      box.current.style.transform = `translate(${e.clientX + (flip ? -316 : 18)}px, ${e.clientY + 18}px)`;
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  let title = '';
  let body = '';
  let quote = '';
  let cta = '';
  if (hover?.kind === 'me') {
    title = "That's me";
    body = `${profile.name}, ${profile.title.toLowerCase()} at USICT.`;
    quote = 'Glasses on, headphones on, compiling.';
  } else if (hover?.kind === 'npc') {
    title = 'Also me (earlier)';
    body = 'Debugging on the bench outside D-Block.';
    quote = 'It works on my machine. Mostly.';
  } else if (hover?.kind === 'building') {
    const b = buildings.find((x) => x.id === hover.id)!;
    const l = b.location ? locationById[b.location] : null;
    title = b.name;
    body = l ? l.blurb : 'Part of the campus. Nothing to open here yet.';
    quote = l ? l.quote : '';
    cta = l ? 'Click to fast-travel' : '';
  }

  return (
    <div ref={box} className="pointer-events-none fixed left-0 top-0 z-40" style={{ visibility: hover ? 'visible' : 'hidden' }}>
      {hover && (
        <div key={JSON.stringify(hover)} className="comic comic-blue pop-in w-[300px] p-3">
          <div className="flex gap-3">
            <AvatarSvg size={52} />
            <div className="min-w-0">
              <p className="font-poster text-xl leading-none">{title.toUpperCase()}</p>
              <p className="mt-1 text-[13px] leading-snug">{body}</p>
            </div>
          </div>
          {quote && <p className="mt-2 border-t-2 border-[#0b0d1a] pt-2 text-[12px] italic">“{quote}”</p>}
          {cta && <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#c0262f]">{cta} ▸</p>}
        </div>
      )}
    </div>
  );
}

function Prompt() {
  const nearby = useWorld((s) => s.nearby);
  const panel = useWorld((s) => s.panel);
  const openPanel = useWorld((s) => s.openPanel);
  if (!nearby || panel) return null;
  const l = locationById[nearby];
  return (
    <button
      onClick={() => openPanel(nearby)}
      className="pop-in pointer-events-auto absolute bottom-[12%] left-1/2 flex -translate-x-1/2 items-center gap-3 border-2 border-[#0b0d1a] bg-[#f4efe6] px-4 py-2 text-[#0b0d1a] shadow-[5px_5px_0_#c0262f]"
    >
      <span className="hud-key !border-[#0b0d1a] !text-[#0b0d1a]">E</span>
      <span className="font-poster text-xl">{nearby === 'gate' ? 'READ THE INTRO' : `ENTER ${l.name.split(' · ')[0].toUpperCase()}`}</span>
    </button>
  );
}

export function HUD({ touch }: { touch: boolean }) {
  const area = useWorld((s) => s.area);
  const nearby = useWorld((s) => s.nearby);
  const visited = useWorld((s) => s.visited);
  const setMenu = useWorld((s) => s.setMenu);
  const [hint, setHint] = useState(true);

  useEffect(() => {
    const id = window.setTimeout(() => setHint(false), 14000);
    return () => window.clearTimeout(id);
  }, []);

  const status = nearby ? locationById[nearby].status : 'EXPLORING';
  const mission = !visited.includes('devroom') ? 'Find the Dev Room (north) and explore my projects' : visited.length < locations.length ? `Visit every location · ${visited.length}/${locations.length}` : 'All found. Say hi ✉';

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {/* top-left: player card + location */}
      <div className="absolute left-3 top-3 space-y-2 sm:left-5 sm:top-5">
        <div className="pointer-events-auto flex items-center gap-3 border-2 border-[#0b0d1a] bg-[#0b0d1a] pr-4 shadow-[4px_4px_0_#2f7bff]">
          <AvatarSvg size={46} />
          <div>
            <p className="font-poster text-lg leading-none">AMAN KUMAR</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#f4efe6]/70">CS + AI · USICT · Class of 2028</p>
          </div>
        </div>
        <div className="hud-chip max-w-[19rem] space-y-1 px-3 py-2 leading-relaxed">
          <p><span className="text-[#ff6b72]">Location</span> {area}</p>
          <p><span className="text-[#ff6b72]">Status</span> {status}</p>
          <p className="hidden sm:block"><span className="text-[#ff6b72]">Mission</span> {mission}</p>
        </div>
      </div>

      {/* top-right: map + shortcuts */}
      <div className="absolute right-3 top-3 flex flex-col items-end gap-2 sm:right-5 sm:top-5">
        <div className="pointer-events-auto hidden sm:block">
          <Minimap />
        </div>
        <div className="pointer-events-auto flex gap-2">
          <button className="hud-chip px-2.5 py-1.5 hover:bg-[#c0262f]" onClick={() => setMenu(true)}>
            ☰ Travel <span className="opacity-60">[M]</span>
          </button>
          <a className="hud-chip px-2.5 py-1.5 hover:bg-[#2f7bff]" href={`mailto:${profile.email}`}>
            ✉ Contact
          </a>
        </div>
        <Link to="/portfolio" className="pointer-events-auto hud-chip px-2.5 py-1.5 hover:bg-[#f4efe6] hover:text-[#0b0d1a]">
          Skip to portfolio →
        </Link>
      </div>

      {/* bottom-left controls */}
      {hint && !touch && (
        <div className="hud-chip absolute bottom-5 left-5 flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2 normal-case">
          <span><span className="hud-key">W</span><span className="hud-key">A</span><span className="hud-key">S</span><span className="hud-key">D</span> move</span>
          <span><span className="hud-key">Shift</span> sprint</span>
          <span><span className="hud-key">Space</span> jump</span>
          <span><span className="hud-key">E</span> interact</span>
          <span>drag = look · wheel = zoom</span>
          <span><span className="hud-key">Esc</span> menu</span>
        </div>
      )}

      <Prompt />
      <HoverCard />
    </div>
  );
}
