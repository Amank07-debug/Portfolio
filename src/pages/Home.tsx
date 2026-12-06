import { useEffect, useRef, useState } from 'react';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Projects from '@/sections/Projects';
import Experience from '@/sections/Experience';
import Skills from '@/sections/Skills';
import Contact from '@/sections/Contact';
import { Loader } from '@/components/portfolio/Loader';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap';

const STROKES = 'path.wb-stroke, polygon.wb-stroke, polyline.wb-stroke, line.wb-stroke, rect.wb-stroke, ellipse.wb-stroke';

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    document.title = 'Aman Kumar · Developer, builder, curious mind';
  }, []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const pf = root.current!.closest('.pf');

      // Work and Contact are dark: the whole page shifts as you scroll into them.
      q('[data-theme="dark"]').forEach((el: HTMLElement) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => pf?.classList.toggle('is-dark', self.isActive),
        });
      });

      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        root.current!.classList.add('reduced');
        return;
      }

      // Hero intro, held until the loader lifts.
      const tl = gsap.timeline({ paused: true });
      tl.from(q('.hero-letter'), { yPercent: 115, duration: 1.3, stagger: 0.045, ease: 'expo.out' }, 0)
        .from(q(STROKES), { drawSVG: 0, duration: 1.6, stagger: 0.006, ease: 'power2.inOut' }, 0.1)
        .from(q('.wb-face > polygon:not(.wb-stroke), g.wb-stroke, .wb-layer text, .wb-layer circle, .wb-layer ellipse:not(.wb-stroke)'), { opacity: 0, duration: 0.9, stagger: 0.004, ease: 'power1.out' }, 0.9)
        .from(q('.wb-callout'), { autoAlpha: 0, y: 8, duration: 0.8, stagger: 0.12 }, 1.4)
        .from(q('[data-hero-fade]'), { autoAlpha: 0, y: 18, duration: 1, stagger: 0.08 }, 0.35);
      intro.current = tl;

      // About: words ink in as you read.
      q('[data-scrub-words]').forEach((el: HTMLElement) => {
        const split = SplitText.create(el, { type: 'words' });
        gsap.fromTo(split.words, { opacity: 0.13 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 50%', scrub: true } });
      });

      // Section headings rise line by line.
      q('[data-split]').forEach((el: HTMLElement) => {
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 1.2, stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 85%', once: true } }),
        });
      });

      // Project titles stretch from condensed to wide as they cross the screen.
      q('[data-stretch]').forEach((el: HTMLElement) => {
        gsap.fromTo(el, { fontVariationSettings: "'wdth' 62, 'wght' 800" }, { fontVariationSettings: "'wdth' 108, 'wght' 800", ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 30%', scrub: 0.6 } });
      });
      q('[data-stretch-wide]').forEach((el: HTMLElement) => {
        gsap.fromTo(el, { fontVariationSettings: "'wdth' 66, 'wght' 800" }, { fontVariationSettings: "'wdth' 106, 'wght' 800", ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 40%', scrub: 0.6 } });
      });

      // Figures open like a shutter.
      q('[data-reveal]').forEach((el: HTMLElement) => {
        gsap.to(el, { clipPath: 'inset(0 0 0% 0)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      });

      q('[data-fade]').forEach((el: HTMLElement) => {
        gsap.from(el, { autoAlpha: 0, y: 26, duration: 1.1, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
    },
    { scope: root },
  );

  useEffect(() => {
    if (booted) intro.current?.play();
  }, [booted]);

  return (
    <div ref={root}>
      <Loader onDone={() => setBooted(true)} />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </div>
  );
}
