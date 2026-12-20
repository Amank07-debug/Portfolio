import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { profile, sections } from '@/data/site';

type Command = { id: string; group: string; label: string; hint: string; run: () => void };

/**
 * ⌘K / Ctrl+K palette: jump to any chapter, open a profile, grab the résumé.
 * Also serves as the menu on small screens.
 */
export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const commands = useMemo<Command[]>(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ block: 'start' });
    const ext = (href: string) => () => window.open(href, '_blank', 'noopener,noreferrer');
    return [
      ...sections.map((s, i) => ({ id: s.id, group: 'Go to', label: s.file, hint: `${String(i).padStart(2, '0')} · ${s.label}`, run: go(s.id) })),
      { id: 'resume', group: 'Open', label: 'resume.pdf', hint: 'Download', run: () => { const a = document.createElement('a'); a.href = profile.resumePath; a.download = ''; a.click(); } },
      { id: 'github', group: 'Open', label: 'GitHub', hint: 'amank07-debug', run: ext(profile.socials.github) },
      { id: 'linkedin', group: 'Open', label: 'LinkedIn', hint: 'aman-kumar-debug', run: ext(profile.socials.linkedin) },
      { id: 'leetcode', group: 'Open', label: 'LeetCode', hint: 'amankumar2019', run: ext(profile.socials.leetcode) },
      { id: 'email', group: 'Open', label: 'Email', hint: profile.email, run: () => (window.location.href = `mailto:${profile.email}`) },
      { id: 'world', group: 'Open', label: 'Amanverse', hint: 'Walk my 3D campus', run: () => navigate('/amanverse') },
    ];
  }, [navigate]);

  const list = commands.filter((c) => `${c.label} ${c.hint} ${c.group}`.toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => {
    if (!open) return;
    setQ('');
    setSel(0);
    const prev = document.activeElement as HTMLElement | null;
    const raf = requestAnimationFrame(() => input.current?.focus());
    document.documentElement.style.overflow = 'hidden';
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = '';
      prev?.focus?.({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;

  const run = (c?: Command) => {
    if (!c) return;
    onClose();
    // Let the dialog close (and scroll unlock) before acting.
    requestAnimationFrame(() => c.run());
  };

  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSel((s) => Math.min(list.length - 1, s + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSel((s) => Math.max(0, s - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(list[sel]);
    }
  };

  let lastGroup = '';
  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-xl overflow-hidden rounded-lg border border-bone/15 bg-ink-2 shadow-[0_40px_120px_-20px_rgba(0,0,0,.9)]"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={key}
      >
        <div className="flex items-center gap-3 border-b border-bone/10 px-4">
          <span className="font-mono text-accent" aria-hidden="true">
            ›
          </span>
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            placeholder="Type a file, a link or a chapter…"
            className="h-12 w-full bg-transparent font-mono text-[0.875rem] text-bone placeholder:text-muted focus:outline-none"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={list[sel] ? `cmd-${list[sel].id}` : undefined}
          />
          <kbd className="rounded border border-bone/15 px-1.5 py-0.5 font-mono text-[0.65rem] text-muted">ESC</kbd>
        </div>
        <ul id="palette-list" role="listbox" className="max-h-[52vh] overflow-y-auto py-2">
          {list.length === 0 && <li className="px-4 py-6 text-center font-mono text-[0.8rem] text-muted">No matches.</li>}
          {list.map((c, i) => {
            const head = c.group !== lastGroup;
            lastGroup = c.group;
            return (
              <li key={c.id} role="presentation">
                {head && <p className="px-4 pb-1 pt-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted">{c.group}</p>}
                <button
                  id={`cmd-${c.id}`}
                  role="option"
                  aria-selected={i === sel}
                  onMouseEnter={() => setSel(i)}
                  onClick={() => run(c)}
                  className={`flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left font-mono text-[0.85rem] ${
                    i === sel ? 'bg-accent text-ink' : 'text-bone'
                  }`}
                >
                  <span>{c.label}</span>
                  <span className={`truncate text-[0.75rem] ${i === sel ? 'text-ink/70' : 'text-muted'}`}>{c.hint}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="flex gap-4 border-t border-bone/10 px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted">
          <span>↑↓ Navigate</span>
          <span>↵ Open</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
