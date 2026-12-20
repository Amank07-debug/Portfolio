import { useEffect, useRef } from 'react';

/**
 * Chapter 00, the signature moment. A pinned scene driven by one CSS variable (--p, 0 → 1):
 * the portrait opens from a small frame, an atmospheric copy of it fills the screen behind,
 * and AMAN / KUMAR slide in from either side and lock over the photograph.
 *
 * The source photo is Aman's GitHub avatar (460 px), so the sharp frame never grows past
 * ~1.5x and the full-bleed layer is deliberately blurred into atmosphere.
 */
export default function NameReveal() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '1');
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      el.style.setProperty('--p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={root} className="reveal relative" data-chapter="top" aria-label="Aman Kumar" style={{ ['--p' as string]: 0 }}>
      <div className="reveal-pin sticky top-0 h-[100svh] overflow-hidden">
        {/* Atmosphere: the same photo, blurred into light and shadow */}
        <div className="reveal-bg absolute inset-0" aria-hidden="true">
          {/* Pre-blurred 96px image, stretched: same look as a CSS blur filter at a fraction of the paint cost. */}
          <img src="/images/aman-portrait-blur.webp" alt="" className="h-full w-full scale-110 object-cover" loading="lazy" decoding="async" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,11,10,.75)_70%)]" />
        </div>

        {/* Chapter marker */}
        <div className="absolute inset-x-0 top-14 z-20 flex items-center justify-between px-5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-bone/70 sm:px-8 lg:px-12">
          <span>
            <span className="text-accent">Chapter 00</span> · Introduction
          </span>
          <span className="hidden sm:inline">Who's behind the code</span>
        </div>

        {/* The portrait */}
        <figure className="reveal-frame absolute left-1/2 top-[47%] z-10 aspect-[4/5] w-[min(78vw,calc(64svh*0.8),32rem)]">
          <picture>
            <source srcSet="/images/aman-portrait-color.webp" type="image/webp" />
            <img
              src="/images/aman-portrait-color.jpg"
              alt="Portrait of Aman Kumar"
              width={460}
              height={460}
              className="reveal-img h-full w-full object-cover object-[50%_30%]"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" aria-hidden="true" />
          <figcaption className="reveal-cap absolute bottom-4 left-4 right-4 flex justify-between font-mono text-[0.62rem] uppercase tracking-[0.14em] text-bone/80">
            <span>Aman Kumar</span>
            <span>New Delhi, IN</span>
          </figcaption>
        </figure>

        {/* The name */}
        <p className="reveal-name pointer-events-none absolute inset-x-0 top-1/2 z-20 -translate-y-1/2 select-none" aria-hidden="true">
          <span className="disp reveal-first block px-[3vw] text-left text-[clamp(5.5rem,24vw,26rem)] leading-[0.8] text-bone mix-blend-difference sm:text-[clamp(5rem,21vw,24rem)]">
            Aman
          </span>
          <span className="disp reveal-last block px-[3vw] text-right text-[clamp(5.5rem,24vw,26rem)] leading-[0.8] text-accent sm:text-[clamp(5rem,21vw,24rem)]">
            Kumar
          </span>
        </p>

        {/* Closing line + progress */}
        <div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-6 sm:px-8 lg:px-12">
          <p className="reveal-line mx-auto max-w-xl text-center text-[clamp(1.05rem,0.9rem+0.6vw,1.35rem)] leading-snug text-bone">
            Developer, builder, curious mind. Most of what I know, I learned by building things.
          </p>
          <div className="mt-5 flex items-center gap-4 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-bone/60">
            <span>00</span>
            <span className="relative h-px flex-1 bg-bone/15">
              <span className="reveal-progress absolute inset-0 origin-left bg-accent" />
            </span>
            <span>01 About</span>
          </div>
        </div>
      </div>
    </section>
  );
}
