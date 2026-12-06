import { createContext, useEffect, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface ScrollContextProps {
  scrollTo: (target: string | number | HTMLElement) => void;
}

export const ScrollContext = createContext<ScrollContextProps>({ scrollTo: () => {} });

/**
 * Lenis drives smooth scrolling and is ticked by GSAP's clock, so
 * ScrollTrigger and the scroll position never drift out of sync.
 */
export const ScrollProvider = ({ children }: { children: ReactNode }) => {
  const reduced = usePrefersReducedMotion();
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;
    const instance = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
    lenis.current = instance;
    instance.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis.current = null;
    };
  }, [reduced]);

  const scrollTo = (target: string | number | HTMLElement) => {
    if (lenis.current) {
      lenis.current.scrollTo(target, { offset: 0, duration: 1.6 });
      return;
    }
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target instanceof HTMLElement ? target : null;
    window.scrollTo({ top: el ? el.getBoundingClientRect().top + window.scrollY : typeof target === 'number' ? target : 0 });
  };

  return <ScrollContext.Provider value={{ scrollTo }}>{children}</ScrollContext.Provider>;
};
