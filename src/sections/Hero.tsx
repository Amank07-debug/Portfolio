import { useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { hero, profile } from '@/data/site';
import { useDelhiTime } from '@/hooks/useDelhiTime';
import { fileByName, files, type EditorFile, type TokKind } from '@/components/portfolio/editorFiles';

const color: Record<TokKind, string> = {
  k: 'text-[#FF8A5B]', // keywords
  s: 'text-[#C7D79C]', // strings
  p: 'text-[#A8B8FF]', // properties / identifiers
  f: 'text-[#F2D27A]', // functions / exported names
  c: 'text-muted italic', // comments
  t: 'text-[#7FD1C7]', // types
  n: 'text-[#F2A93B]', // numbers
  x: 'text-bone/85', // punctuation
};

const fileIcon = (name: string) => (name.endsWith('.pdf') ? 'PDF' : name.endsWith('.ts') ? 'TS' : '⟨⟩');
const fileTint = (name: string) => (name.endsWith('.pdf') ? 'text-[#FF8A5B]' : name.endsWith('.ts') ? 'text-[#A8B8FF]' : 'text-[#7FD1C7]');

function FileGlyph({ name }: { name: string }) {
  return (
    <span className={`w-5 shrink-0 text-[0.6rem] font-semibold ${fileTint(name)}`} aria-hidden="true">
      {fileIcon(name)}
    </span>
  );
}

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ block: 'start' });
const openPalette = () => window.dispatchEvent(new CustomEvent('palette:open'));

/* ───────── Explorer ───────── */
function Explorer({ active, onOpen }: { active: string; onOpen: (name: string) => void }) {
  const [rootOpen, setRootOpen] = useState(true);
  const [publicOpen, setPublicOpen] = useState(true);
  const src = files.filter((fl) => !fl.binary);
  const folder = 'flex w-full items-center gap-1.5 px-3 py-1 text-left font-mono text-[0.72rem] font-medium uppercase tracking-[0.06em] hover:bg-bone/[.04]';
  const row = (on: boolean) =>
    `flex w-full items-center gap-2.5 py-1 pr-3 text-left transition-colors hover:bg-bone/[.06] ${
      on ? 'border-l-2 border-accent bg-bone/[.08] pl-[1.625rem] text-bone' : 'pl-7 text-bone-2'
    }`;

  return (
    <nav aria-label="Explorer" className="hidden w-60 shrink-0 flex-col border-r border-bone/10 bg-[#0E0E0C] md:flex">
      <p className="px-4 pb-2 pt-3 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">Explorer</p>
      <button type="button" className={`${folder} text-bone`} aria-expanded={rootOpen} onClick={() => setRootOpen((o) => !o)}>
        <span className={`inline-block transition-transform ${rootOpen ? '' : '-rotate-90'}`} aria-hidden="true">
          ▾
        </span>
        aman-kumar
      </button>
      {rootOpen && (
        <ul className="font-mono text-[0.8rem]">
          {src.map((fl) => (
            <li key={fl.name}>
              <button type="button" onClick={() => onOpen(fl.name)} onDoubleClick={() => scrollTo(fl.target)} className={row(active === fl.name)} aria-current={active === fl.name ? 'true' : undefined} title="Click to open, double-click to jump to the chapter">
                <FileGlyph name={fl.name} />
                {fl.name}
              </button>
            </li>
          ))}
          <li>
            <button type="button" className={`${folder} mt-1 text-bone-2`} aria-expanded={publicOpen} onClick={() => setPublicOpen((o) => !o)}>
              <span className={`inline-block transition-transform ${publicOpen ? '' : '-rotate-90'}`} aria-hidden="true">
                ▾
              </span>
              public
            </button>
          </li>
          {publicOpen && (
            <>
              <li>
                <button type="button" onClick={() => onOpen('resume.pdf')} className={row(active === 'resume.pdf')} aria-current={active === 'resume.pdf' ? 'true' : undefined}>
                  <FileGlyph name="resume.pdf" />
                  resume.pdf
                </button>
              </li>
              <li>
                <Link to="/amanverse" className={row(false)}>
                  <span className="w-5 shrink-0 text-[0.6rem] font-semibold text-accent" aria-hidden="true">
                    3D
                  </span>
                  amanverse/ <span className="ml-auto text-muted">↗</span>
                </Link>
              </li>
            </>
          )}
        </ul>
      )}

      <div className="mt-auto border-t border-bone/10 px-4 py-2.5 font-mono text-[0.68rem] leading-snug text-muted">
        <p className="uppercase tracking-[0.14em]">Elsewhere</p>
        <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="mt-1 flex h-7 items-center hover:text-bone">
          github/amank07-debug ↗
        </a>
        <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="flex h-7 items-center hover:text-bone">
          in/aman-kumar-debug ↗
        </a>
        <a href={profile.socials.leetcode} target="_blank" rel="noopener noreferrer" className="flex h-7 items-center hover:text-bone">
          leetcode/amankumar2019 ↗
        </a>
      </div>
    </nav>
  );
}

/* ───────── Activity bar ───────── */
function ActivityBar() {
  const item = 'grid h-11 w-12 place-items-center text-muted transition-colors hover:text-bone';
  return (
    <div className="hidden w-12 shrink-0 flex-col items-center border-r border-bone/10 bg-ink md:flex">
      <span className={`${item} border-l-2 border-accent text-bone`} aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5" />
        </svg>
      </span>
      <button type="button" className={item} onClick={openPalette} aria-label="Search (Ctrl+K)" title="Search (Ctrl+K)">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="11" cy="11" r="6" />
          <path d="m20 20-4.5-4.5" />
        </svg>
      </button>
      <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className={item} aria-label="Source control: GitHub" title="GitHub">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="6" cy="5" r="2" />
          <circle cx="6" cy="19" r="2" />
          <circle cx="18" cy="8" r="2" />
          <path d="M6 7v10M18 10c0 4-6 3-12 7" />
        </svg>
      </a>
    </div>
  );
}

/* ───────── Editor body ───────── */
function Code({ file }: { file: EditorFile }) {
  if (file.binary) {
    return (
      <div className="grid h-full place-items-center px-6 py-10 text-center">
        <div className="max-w-sm">
          <p className="font-mono text-[0.8rem] leading-relaxed text-bone-2">
            <span className="text-muted">resume.pdf</span> is a binary file and isn't shown in the text editor.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={profile.resumePath} download className="btn btn-accent h-10">
              Download <span className="arrow arrow-s" aria-hidden="true">↓</span>
            </a>
            <a href={profile.resumePath} target="_blank" rel="noopener noreferrer" className="btn btn-ghost h-10">
              Open anyway <span className="arrow arrow-ne" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    );
  }
  return (
    <pre className="h-full overflow-auto py-1 font-mono text-[0.72rem] leading-[1.85] [scrollbar-width:thin] sm:text-[0.8rem] xl:text-[0.84rem]" aria-label={`${file.name}: ${file.summary}`}>
      {/* Code lens, as in VS Code */}
      <button
        type="button"
        onClick={() => scrollTo(file.target)}
        className="mb-1 ml-12 flex items-center gap-1.5 font-mono text-[0.68rem] text-muted transition-colors hover:text-accent"
      >
        <span aria-hidden="true">▸</span> {file.target === 'top' ? 'Continue the story' : `Open chapter ${file.chapter} · ${file.title}`}
      </button>
      <code className="code" key={file.name}>
        {file.lines.map((line, i) => (
          <span key={i} className="code-line fade-in flex pr-4 hover:bg-bone/[.04]" style={{ ['--d' as string]: `${Math.min(i, 24) * 22}ms` }}>
            <span className="whitespace-pre">
              {line.map(([kind, text], j) => (
                <span key={j} className={color[kind]}>
                  {text}
                </span>
              ))}
              {i === file.lines.length - 1 && <span className="caret ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-accent" aria-hidden="true" />}
            </span>
          </span>
        ))}
      </code>
    </pre>
  );
}

function Preview({ file }: { file: EditorFile }) {
  if (file.name === 'intro.tsx') {
    return (
      <div className="relative py-6 xl:py-0" key="intro">
        <p className="fade-in font-mono text-[0.75rem] uppercase tracking-[0.14em] text-accent" style={{ ['--d' as string]: '100ms' }}>
          {profile.name} · Software developer
        </p>
        <p className="fade-in mt-4 text-[clamp(2.1rem,1rem+2.7vw,3.75rem)] font-semibold leading-[1.0] tracking-[-0.045em]" style={{ ['--d' as string]: '180ms' }}>
          I build <span className="text-accent">backend systems</span> and intelligent products that solve real problems.
        </p>
        <p className="fade-in mt-5 max-w-[30rem] text-[1rem] leading-relaxed text-bone-2" style={{ ['--d' as string]: '260ms' }}>
          B.Tech CSE (AI) at USICT, GGSIPU. Recently a Data Science Intern at GreenCell Mobility and an AI/ML Intern at AICTE Idea Lab. {hero.availability}.
        </p>
        <div className="fade-in mt-7 flex flex-wrap gap-3" style={{ ['--d' as string]: '340ms' }}>
          <a href="#work" className="btn btn-accent h-11">
            View projects <span className="arrow arrow-e" aria-hidden="true">→</span>
          </a>
          <a href={profile.resumePath} download className="btn btn-ghost h-11">
            Résumé <span className="arrow arrow-s" aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    );
  }

  const isPdf = !!file.binary;
  return (
    <div className="relative py-6 xl:py-0" key={file.name}>
      <p className="fade-in font-mono text-[0.75rem] uppercase tracking-[0.14em] text-accent" style={{ ['--d' as string]: '60ms' }}>
        {isPdf ? 'public / resume.pdf' : `Chapter ${file.chapter} · ${file.name}`}
      </p>
      <p className="disp fade-in mt-4 text-[clamp(3.25rem,2rem+4vw,6.5rem)]" style={{ ['--d' as string]: '120ms' }}>
        {file.title}
      </p>
      <p className="fade-in mt-5 max-w-[30rem] text-[1.0625rem] leading-relaxed text-bone-2" style={{ ['--d' as string]: '180ms' }}>
        {file.summary}
      </p>
      <div className="fade-in mt-7 flex flex-wrap gap-3" style={{ ['--d' as string]: '240ms' }}>
        {isPdf ? (
          <a href={profile.resumePath} download className="btn btn-accent h-11">
            Download résumé <span className="arrow arrow-s" aria-hidden="true">↓</span>
          </a>
        ) : (
          <a href={`#${file.target}`} className="btn btn-accent h-11">
            Open chapter {file.chapter} <span className="arrow arrow-e" aria-hidden="true">→</span>
          </a>
        )}
        {file.name === 'contact.tsx' && (
          <a href={`mailto:${profile.email}`} className="btn btn-ghost h-11">
            Email me <span className="arrow arrow-ne" aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </div>
  );
}

export default function Hero() {
  const time = useDelhiTime();
  const [active, setActive] = useState('intro.tsx');
  const [open, setOpen] = useState<string[]>(['intro.tsx']);
  const file = fileByName(active);

  const openFile = (name: string) => {
    setOpen((o) => (o.includes(name) ? o : [...o, name]));
    setActive(name);
  };
  const closeFile = (name: string) => {
    const next = open.filter((x) => x !== name);
    if (!next.length) next.push('intro.tsx');
    setOpen(next);
    if (name === active) setActive(next[Math.max(0, open.indexOf(name) - 1)] ?? next[0]);
  };

  // Arrow keys move between tabs, as in any tab list.
  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const tabs = [...e.currentTarget.querySelectorAll<HTMLElement>('[data-tab]')].filter((t) => t.offsetParent !== null);
    const i = tabs.indexOf(document.activeElement as HTMLElement);
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    next?.focus();
    next?.click();
    e.preventDefault();
  };

  return (
    <section id="top" aria-label="Introduction" className="relative flex min-h-[100svh] flex-col pt-[2.875rem] md:h-[100svh] md:min-h-[42rem]">
      <h1 className="sr-only">Aman Kumar, software developer: backend systems, AI/ML and full stack</h1>
      <div className="flex min-h-0 flex-1">
        <ActivityBar />
        <Explorer active={active} onOpen={openFile} />

        {/* Editor */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Tabs: open files on desktop, every file on mobile (where there is no explorer) */}
          <div role="toolbar" aria-label="Open files" onKeyDown={onTabKey} className="flex h-10 shrink-0 items-stretch overflow-x-auto border-b border-bone/10 bg-[#0E0E0C] font-mono text-[0.75rem] [scrollbar-width:none]">
            {files.map((fl) => {
              const on = fl.name === active;
              const isOpen = open.includes(fl.name);
              return (
                <div key={fl.name} className={`group relative shrink-0 items-stretch border-r border-bone/10 ${isOpen ? 'flex' : 'flex md:hidden'} ${on ? 'bg-ink text-bone' : 'text-muted'}`}>
                  {on && <span className="absolute inset-x-0 top-0 h-[2px] bg-accent" aria-hidden="true" />}
                  <button
                    type="button"
                    data-tab
                    aria-current={on ? 'true' : undefined}
                    aria-controls="editor-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => openFile(fl.name)}
                    className="flex items-center gap-2 pl-4 pr-2 transition-colors hover:text-bone"
                  >
                    <FileGlyph name={fl.name} />
                    {fl.name}
                  </button>
                  <button
                    type="button"
                    onClick={() => closeFile(fl.name)}
                    className={`mr-1.5 hidden h-6 w-6 place-self-center rounded text-[0.8rem] leading-none text-muted transition hover:bg-bone/10 hover:text-bone md:grid ${on ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 focus-visible:opacity-100'}`}
                    aria-label={`Close ${fl.name}`}
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>

          <p className="flex h-7 shrink-0 items-center gap-1.5 px-4 font-mono text-[0.7rem] text-muted">
            {file.binary ? 'public' : 'src'} <span aria-hidden="true">›</span> {file.name} <span aria-hidden="true">›</span> <span className="text-bone-2">{file.symbol}</span>
          </p>

          <div id="editor-panel" role="region" aria-label={`Editor: ${file.name}`} className="grid min-h-0 flex-1 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
            {/* Code */}
            <div className="relative order-2 max-h-[26rem] min-h-0 overflow-hidden border-t border-bone/10 md:max-h-none xl:order-1 xl:border-r xl:border-t-0">
              <Code file={file} />
            </div>

            {/* Live preview */}
            <div className="relative order-1 flex flex-col justify-between overflow-hidden px-5 py-8 sm:px-8 xl:order-2 xl:px-10 xl:py-8">
              <div className="hero-glow" aria-hidden="true" />
              <p className="relative flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                <span>Preview · {file.name}</span>
                <span className="flex items-center gap-2 text-bone-2">
                  <span className="pulse relative inline-flex h-1.5 w-1.5 rounded-full bg-[#7BE0A6] text-[#7BE0A6]" aria-hidden="true" />
                  Live
                </span>
              </p>

              <div aria-live="polite">
                <Preview file={file} />
              </div>

              <a href="#about" className="relative hidden items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-bone xl:flex">
                <span className="scroll-cue relative block h-8 w-[1px] overflow-hidden bg-bone/15" aria-hidden="true" />
                Scroll to begin · Chapter 00
              </a>
            </div>
          </div>

          {/* Terminal */}
          <div className="hidden h-[6.5rem] shrink-0 flex-col border-t border-bone/10 bg-[#0E0E0C] md:flex">
            <div className="flex gap-5 px-4 pt-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted">
              <span className="border-b border-accent pb-1 text-bone">Terminal</span>
              <span>Problems</span>
              <span>Output</span>
            </div>
            <div className="px-4 pt-2 font-mono text-[0.78rem] leading-relaxed" key={file.name}>
              <p>
                <span className="text-[#7BE0A6]">aman@delhi</span> <span className="text-[#A8B8FF]">~/portfolio</span> <span className="text-muted">$</span>{' '}
                {file.binary ? 'open public/resume.pdf' : `cat src/${file.name} | summarize`}
              </p>
              <p className="fade-in truncate text-bone-2" style={{ ['--d' as string]: '120ms' }}>
                <span className="text-accent">→</span> {file.summary} <span className="text-muted">Double-click a file to jump to its chapter · ⌘K / Ctrl+K to search.</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className="flex h-7 shrink-0 items-center justify-between gap-4 bg-accent px-3 font-mono text-[0.68rem] text-ink">
        <div className="flex items-center gap-4 overflow-hidden whitespace-nowrap">
          <span>⎇ main</span>
          <span className="hidden sm:inline">✓ Open to internships</span>
          <span className="hidden md:inline">0 problems</span>
        </div>
        <div className="flex items-center gap-4 whitespace-nowrap">
          <span className="hidden md:inline">{file.binary ? '1 page' : `Ln ${file.lines.length}, Col 1`}</span>
          <span className="hidden sm:inline">{file.lang}</span>
          <span className="tabular-nums">Delhi {time} IST</span>
        </div>
      </div>
    </section>
  );
}
