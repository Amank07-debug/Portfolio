import { useEffect, useRef } from 'react';
import Hero from '@/sections/Hero';
import NameReveal from '@/sections/NameReveal';
import About from '@/sections/About';
import Projects from '@/sections/Projects';
import Experience from '@/sections/Experience';
import Skills from '@/sections/Skills';
import Contact from '@/sections/Contact';

export default function Home() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'Aman Kumar · Software developer · Backend, AI/ML, full stack';
  }, []);

  // Subtle reveal on scroll. Content is only hidden after this runs, so the
  // page is fully readable without it; reduced motion is handled in CSS.
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const targets = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]'));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    // Anything already on screen shows at once; the rest waits for scroll.
    targets.forEach((t) => io.observe(t));
    el.classList.add('reveal-armed');
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root}>
      <Hero />
      <NameReveal />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </div>
  );
}
