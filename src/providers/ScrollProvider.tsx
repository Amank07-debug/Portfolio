import { createContext, useCallback, useMemo, type ReactNode } from 'react';

interface ScrollContextProps {
  scrollTo: (target: string | number | HTMLElement) => void;
}

export const ScrollContext = createContext<ScrollContextProps>({ scrollTo: () => {} });

/**
 * Native scrolling. Smoothness comes from CSS `scroll-behavior` (only when the
 * visitor has not asked for reduced motion), and sections carry
 * `scroll-margin-top` so the fixed nav never covers a heading.
 */
export const ScrollProvider = ({ children }: { children: ReactNode }) => {
  const scrollTo = useCallback((target: string | number | HTMLElement) => {
    if (typeof target === 'number') {
      window.scrollTo({ top: target });
      return;
    }
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
    el?.scrollIntoView({ block: 'start' });
  }, []);

  const value = useMemo(() => ({ scrollTo }), [scrollTo]);
  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
};
