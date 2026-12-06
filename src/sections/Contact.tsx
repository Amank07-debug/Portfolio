import { useState } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '@/data/site';
import { UniverseBadge } from '@/components/portfolio/UniverseBadge';
import { useScroll } from '@/hooks/useScroll';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { scrollTo } = useScroll();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" data-theme="dark" className="relative flex min-h-[100svh] flex-col justify-between pt-32">
      <div className="wrap">
        <p className="meta">06 · Contact</p>
        <p className="it mt-10 text-[clamp(2rem,5vw,4.6rem)] leading-none">Have an interesting idea?</p>
        <h2 className="disp mt-3 whitespace-nowrap text-[clamp(2.6rem,10.4vw,12.5rem)]" data-stretch-wide>
          LET'S BUILD
          <br />
          SOMETHING.
        </h2>

        <div className="mt-14 grid grid-cols-12 items-end gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-8">
            <a href={`mailto:${profile.email}`} className="u-link break-all text-[clamp(1.4rem,3.4vw,3rem)] font-semibold tracking-[-0.02em] text-bone" data-cursor="Write ✉">
              {profile.email}
            </a>
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 font-plex text-xs uppercase tracking-[0.08em]">
              <button onClick={copy} className="u-link text-[#8fa2ff]">{copied ? 'Copied ✓' : 'Copy email'}</button>
              <a className="u-link" href={profile.socials.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a className="u-link" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a className="u-link" href={profile.socials.leetcode} target="_blank" rel="noopener noreferrer">LeetCode ↗</a>
              <a className="u-link" href={profile.resumePath} download>Résumé ↓</a>
            </div>
          </div>
          <div className="col-span-12 flex items-center gap-5 lg:col-span-4 lg:justify-end">
            <UniverseBadge size={120} dark />
            <p className="max-w-[13rem] text-sm leading-snug text-bone/60">
              Prefer something playful? <Link to="/" className="u-link text-bone">Walk around my 3D campus</Link>.
            </p>
          </div>
        </div>
      </div>

      <footer className="wrap mt-24 flex flex-wrap items-center justify-between gap-3 border-t rule py-5 meta">
        <span>© {new Date().getFullYear()} Aman Kumar</span>
        <span>Designed and built by me, in Delhi</span>
        <button onClick={() => scrollTo('#top')} className="u-link">Back to top ↑</button>
      </footer>
    </section>
  );
}
