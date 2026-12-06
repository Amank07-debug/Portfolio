import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { achievements, education, experience, profile, skillGroups } from '@/data/portfolio';
import { locationById, type LocationId } from '../data/campus';
import { useWorld } from '../state/store';
import { AvatarSvg } from './AvatarSvg';
import { Showcase } from './Showcase';

const COURSEWORK = ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'Software Engineering'];

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t-2 border-[#0b0d1a] pt-3">
      <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#c0262f]">{label}</p>
      {children}
    </div>
  );
}

function Pending({ children }: { children: ReactNode }) {
  return <p className="border-2 border-dashed border-[#0b0d1a]/40 p-3 text-sm text-[#0b0d1a]/70">{children}</p>;
}

function body(id: LocationId) {
  switch (id) {
    case 'gate':
      return (
        <>
          <p className="text-lg leading-snug">{profile.summary}</p>
          <Section label="Quick links">
            <div className="flex flex-wrap gap-2">
              <a className="btn-ink" href={profile.resumePath} download>Résumé ↓</a>
              <a className="btn-ink" href={profile.socials.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="btn-ink" href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </Section>
        </>
      );
    case 'classroom':
      return (
        <>
          <p className="text-lg leading-snug">{profile.summary}</p>
          <Section label="Education">
            <p className="font-semibold">{education.degree}</p>
            <p className="text-sm">{education.institution}</p>
            <p className="mt-1 font-mono text-xs">{education.expected}</p>
          </Section>
          <Section label="The journey so far">
            <ul className="space-y-2 text-sm">
              <li><b>2024:</b> joined the USICT Training & Placement core team.</li>
              {achievements.map((a) => (
                <li key={a.title}><b>{a.title}:</b> {a.detail}</li>
              ))}
              <li><b>Jun 2026:</b> started as an AI/ML intern at AICTE Idea Lab, GGSIPU.</li>
            </ul>
          </Section>
        </>
      );
    case 'lab':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((g) => (
            <Section key={g.title} label={g.title}>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <span key={s} className="border-2 border-[#0b0d1a] bg-white px-2 py-0.5 text-sm font-medium">{s}</span>
                ))}
              </div>
            </Section>
          ))}
        </div>
      );
    case 'tnp':
      return (
        <>
          {experience.map((e) => (
            <Section key={e.id} label={e.period}>
              <p className="font-poster text-2xl leading-none">{e.role.toUpperCase()}</p>
              <p className="mb-2 text-sm">{e.org}</p>
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {e.points.map((p) => <li key={p}>{p}</li>)}
                {e.id === 'tnp-coordinator' && <li>Coordinated drives for companies including Nagarro, TCS and Infosys.</li>}
              </ul>
            </Section>
          ))}
          <Section label="GreenCell Mobility internship">
            <Pending>Details pending. This role isn't on my résumé yet, so I've left it blank instead of guessing.</Pending>
          </Section>
        </>
      );
    case 'library':
      return (
        <>
          <Section label="Coursework">
            <div className="flex flex-wrap gap-1.5">
              {COURSEWORK.map((c) => <span key={c} className="border-2 border-[#0b0d1a] bg-white px-2 py-0.5 text-sm">{c}</span>)}
            </div>
          </Section>
          <Section label="What I'm reading into">
            <p className="text-sm">B.Tech specialisation in Artificial Intelligence, plus backend systems, geo-spatial data (PostGIS) and real-time apps over WebSockets.</p>
          </Section>
          <Section label="Certifications">
            <Pending>None listed yet. Verified certifications will show up here.</Pending>
          </Section>
        </>
      );
    default:
      return null;
  }
}

export function Panel() {
  const panel = useWorld((s) => s.panel);
  const close = useWorld((s) => s.closePanel);
  if (!panel) return null;
  if (panel === 'devroom') return <Showcase onClose={close} />;
  const l = locationById[panel];

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#070a1f]/55 p-4" onClick={close}>
      <div className="comic panel-in relative flex max-h-[86vh] w-full max-w-2xl flex-col" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={l.name}>
        <div className="halftone pointer-events-none absolute -right-1 -top-1 h-24 w-40 text-[#c0262f]/35" />
        <header className="relative flex items-center gap-4 border-b-[3px] border-[#0b0d1a] bg-[#0b0d1a] p-4 text-[#f4efe6]">
          <AvatarSvg size={54} />
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#ff8a8f]">Status · {l.status}</p>
            <h2 className="font-poster text-3xl leading-none sm:text-4xl">{l.name.toUpperCase()}</h2>
          </div>
          <button onClick={close} className="hud-key !h-8 !min-w-8 text-base hover:bg-[#c0262f]" aria-label="Close">✕</button>
        </header>
        <div className="relative mx-4 -mb-2 mt-4 w-max max-w-[90%] border-2 border-[#0b0d1a] bg-[#ffd84d] px-3 py-1.5 text-sm font-medium italic">
          “{l.quote}”
        </div>
        <div className="scrollbar-thin relative space-y-4 overflow-y-auto p-5 pt-6">{body(panel)}</div>
        <footer className="flex items-center justify-between border-t-2 border-[#0b0d1a] px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider">
          <span><span className="hud-key !border-[#0b0d1a] !text-[#0b0d1a]">Esc</span> back to campus</span>
          <Link to="/portfolio" className="underline">Plain portfolio →</Link>
        </footer>
      </div>
    </div>
  );
}
