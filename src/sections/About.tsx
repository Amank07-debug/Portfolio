import { ChapterHead } from '@/components/portfolio/ChapterHead';

const interests = [
  ['Software development', 'the craft under everything else'],
  ['AI / ML', 'most recently at the AICTE Idea Lab'],
  ['Full-stack engineering', 'from the schema all the way to the screen'],
  ['Data engineering', 'ETL, validation and reporting at GreenCell'],
  ['Creative coding', 'like Amanverse, the 3D campus version of this site'],
  ['Building products', 'things a real person can open and use'],
  ['Experimenting', "most of my projects started as 'what if'"],
];

const card = [
  ['Name', 'Aman Kumar'],
  ['Based in', 'New Delhi, India'],
  ['Studying', 'B.Tech CSE (AI), expected 2028'],
  ['Recently', 'Data Science Intern, GreenCell'],
  ['Also', 'T&P Cell core team, since 2024'],
];

/** "My favourite part is when an idea becomes an API contract, then a schema, then something you can actually click." */
const steps = ['An idea', 'An API contract', 'A schema', 'Something you can click'];

const statement =
  "I'm Aman. I study Computer Science & Engineering, specialising in AI, at USICT, GGSIPU in Delhi. Most of what I know, I learned by building things.";

export default function About() {
  return (
    <section id="about" className="section relative" aria-labelledby="about-title">
      <div className="wrap">
        <ChapterHead
          n="01"
          file="about.tsx"
          id="about-title"
          title={
            <>
              About <span className="text-accent">me</span>
            </>
          }
          aside={
            <ul className="space-y-1.5 font-mono text-[0.78rem] uppercase tracking-[0.12em]">
              {['Software engineer', 'Full-stack developer', 'AI/ML enthusiast'].map((r, i) => (
                <li key={r} className="flex items-center gap-3 text-bone">
                  <span className="text-accent">{String(i + 1).padStart(2, '0')}</span> {r}
                </li>
              ))}
            </ul>
          }
        />

        <p className="scrub-words mt-14 max-w-[24ch] text-[clamp(2rem,1.1rem+3.4vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.045em] md:mt-20">
          {statement.split(' ').map((word, i) => (
            <span key={i}>{word} </span>
          ))}
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <p className="max-w-[36rem] text-[1.125rem] leading-relaxed text-bone-2 lg:col-span-6 lg:col-start-7" data-reveal>
            A geo-spatial backend for Smart India Hackathon, a city-planning dashboard that talks to Gemini, and a dashboard for a smart cane that had to
            raise an alert in under a second. My favourite part is the moment an idea turns into something real:
          </p>
        </div>

        {/* The process, in my own words */}
        <ol className="mt-12 grid gap-px border border-bone/15 bg-bone/15 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
          {steps.map((s, i) => {
            const last = i === steps.length - 1;
            return (
              <li key={s} className={`relative flex min-h-[10rem] flex-col justify-between gap-6 p-5 md:min-h-[12rem] md:p-6 ${last ? 'bg-accent text-ink' : 'bg-ink'}`}>
                <span className={`font-mono text-[0.72rem] uppercase tracking-[0.14em] ${last ? '' : 'text-muted'}`}>Step {String(i + 1).padStart(2, '0')}</span>
                <span className="disp text-[clamp(2rem,1.4rem+1.8vw,3.1rem)]">{s}</span>
                <span className={`absolute right-5 top-4 font-mono text-lg ${last ? '' : 'text-accent'}`} aria-hidden="true">
                  {last ? '✦' : '→'}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-20 grid gap-14 md:mt-28 lg:grid-cols-12 lg:gap-8">
          {/* Catalogue card */}
          <div className="lg:col-span-5" data-reveal>
            <div className="relative max-w-[28rem] -rotate-[1.5deg] bg-paper p-6 text-ink shadow-[8px_8px_0_#FF5A1F] transition-transform duration-500 hover:rotate-0">
              <div className="flex justify-between font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6B675F]">
                <span>Card no. 2028/CSE-AI</span>
                <span>USICT</span>
              </div>
              <div className="mt-3 h-[2px] bg-accent" aria-hidden="true" />
              <dl className="mt-4 font-mono text-[0.8125rem]">
                {card.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-dashed border-ink/25 py-2.5">
                    <dt className="uppercase tracking-[0.08em] text-[#6B675F]">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="disp mt-6 text-[1.75rem]">“Ask me about PostGIS.”</p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-reveal style={{ ['--d' as string]: '100ms' }}>
            <p className="label">Things I keep coming back to</p>
            <ul className="mt-4 border-t border-bone/60">
              {interests.map(([name, aside], i) => (
                <li key={name} className="group grid grid-cols-[2.25rem_1fr] items-baseline border-b py-3.5 rule">
                  <span className="font-mono text-[0.72rem] text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                    <span className="text-[1.125rem] font-semibold tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-1">{name}</span>
                    <span className="text-[0.9375rem] text-muted">{aside}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
