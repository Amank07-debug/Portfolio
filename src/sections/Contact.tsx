import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '@/data/site';
import { useDelhiTime } from '@/hooks/useDelhiTime';

const elsewhere = [
  { label: 'GitHub', href: profile.socials.github, handle: 'amank07-debug' },
  { label: 'LinkedIn', href: profile.socials.linkedin, handle: 'aman-kumar-debug' },
  { label: 'LeetCode', href: profile.socials.leetcode, handle: 'amankumar2019' },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const time = useDelhiTime();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden pb-16 pt-24 md:pt-32" aria-labelledby="contact-title">
      <div className="contact-glow" aria-hidden="true" />
      <div className="wrap relative">
        <div className="flex items-center gap-3 whitespace-nowrap border-t border-bone/15 pt-5 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">
          <span className="text-accent">Chapter 05</span>
          <span aria-hidden="true">·</span>
          <span className="normal-case tracking-normal text-bone-2">contact.tsx</span>
          <span className="h-px flex-1 bg-bone/10" aria-hidden="true" />
          <span className="hidden tabular-nums sm:inline">Delhi · {time} IST</span>
        </div>

        <div className="mt-16 text-center md:mt-20" data-reveal>
          <p className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-bone-2">Open to SWE, backend &amp; AI/ML internships</p>
          <h2 id="contact-title" className="disp mx-auto mt-5 text-[clamp(3.6rem,11vw,11rem)] leading-[0.9]">
            Let's build
            <br />
            something
            <br />
            <span className="text-accent">meaningful.</span>
          </h2>

          <div className="mt-12 flex flex-col items-center gap-6">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-3 break-all text-[clamp(1.25rem,0.9rem+1.6vw,2.25rem)] font-semibold tracking-[-0.03em]"
            >
              <span className="link">{profile.email}</span>
              <span className="arrow arrow-ne text-accent" aria-hidden="true">
                ↗
              </span>
            </a>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={`mailto:${profile.email}`} className="btn btn-accent">
                Say hello <span className="arrow arrow-e" aria-hidden="true">→</span>
              </a>
              <button type="button" onClick={copy} className="btn btn-ghost" aria-live="polite">
                {copied ? 'Copied ✓' : 'Copy email'}
              </button>
              <a href={profile.resumePath} download className="btn btn-ghost">
                Résumé <span className="arrow arrow-s" aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>

        <ul className="mx-auto mt-20 grid max-w-5xl border-y rule sm:grid-cols-4 md:mt-28">
          {elsewhere.map((s) => (
            <li key={s.label} className="border-b rule sm:border-b-0 sm:border-r">
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-1 px-1 py-5 transition-colors hover:bg-ink-2/80 sm:px-5">
                <span className="flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">
                  {s.label}
                  <span className="arrow arrow-ne text-accent" aria-hidden="true">
                    ↗
                  </span>
                </span>
                <span className="font-medium text-bone">{s.handle}</span>
              </a>
            </li>
          ))}
          <li>
            <Link to="/amanverse" className="group flex flex-col gap-1 px-1 py-5 transition-colors hover:bg-ink-2/80 sm:px-5">
              <span className="flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">
                Amanverse
                <span className="arrow arrow-e text-accent" aria-hidden="true">
                  →
                </span>
              </span>
              <span className="font-medium text-bone">Walk my 3D campus</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
