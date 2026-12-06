import { honours } from '@/data/site';

const interests = [
  ['Software development', 'the craft under everything else'],
  ['AI / ML', 'right now, at the AICTE Idea Lab'],
  ['Full-stack engineering', 'from the schema all the way to the screen'],
  ['Creative coding', 'like the 3D campus behind the little planet up top'],
  ['Building products', 'things a real person can open and use'],
  ['Experimenting', "most of my projects started as 'what if'"],
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-40">
      <div className="wrap grid grid-cols-12 gap-x-6 gap-y-14">
        <p className="meta col-span-12 md:col-span-3">02 · About</p>

        <div className="col-span-12 md:col-span-9">
          <p className="font-serif text-[clamp(1.7rem,3.3vw,3.15rem)] leading-[1.14] tracking-[-0.015em]" data-scrub-words>
            I'm Aman. I study Computer Science & Engineering, specialising in AI, at USICT, GGSIPU in Delhi. Most of what I know, I learned by building
            things: a geo-spatial backend for Smart India Hackathon, a city-planning dashboard that talks to Gemini, and a dashboard for a smart cane
            that had to raise an alert in under a second. My favourite part is when an idea becomes an API contract, then a schema, then something you
            can actually click.
          </p>
        </div>

        {/* catalogue card */}
        <div className="col-span-12 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-4" data-fade>
          <div className="relative -rotate-[1.4deg] border border-char/20 bg-[#F7F4EE] p-6 shadow-[0_18px_40px_-24px_rgba(19,19,19,.5)] transition-transform duration-500 hover:rotate-0">
            <div className="absolute inset-x-0 top-11 h-px bg-[#c9564b]/60" />
            <p className="flex justify-between font-plex text-[10px] uppercase tracking-[0.1em] text-smoke">
              <span>Card no. 2028/CSE-AI</span>
              <span>USICT</span>
            </p>
            <dl className="mt-7 space-y-0 font-plex text-[12px]">
              {[
                ['Name', 'Aman Kumar'],
                ['Based in', 'New Delhi, India'],
                ['Studying', 'B.Tech CSE (AI), expected 2028'],
                ['Currently', 'AI/ML Intern, AICTE Idea Lab'],
                ['Also', 'T&P Cell core team, since 2024'],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] border-b border-dashed border-char/20 py-2">
                  <dt className="uppercase tracking-[0.06em] text-smoke">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="it mt-5 text-lg">“Ask me about PostGIS.”</p>
          </div>
        </div>

        <div className="col-span-12 md:col-span-9 md:col-start-4 lg:col-span-5 lg:col-start-8">
          <p className="meta mb-4">Things I keep coming back to</p>
          <ul className="border-t rule">
            {interests.map(([name, aside], i) => (
              <li key={name} className="group grid grid-cols-[2.2rem_1fr] items-baseline border-b rule py-3.5" data-fade>
                <span className="font-plex text-[11px] text-smoke">{String(i + 1).padStart(2, '0')}</span>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className="text-xl font-semibold tracking-tight transition-[font-variation-settings] duration-500 [font-variation-settings:'wdth'_100] group-hover:[font-variation-settings:'wdth'_120]">{name}</span>
                  <span className="it text-base text-smoke">{aside}</span>
                </div>
              </li>
            ))}
          </ul>

          <p className="meta mb-3 mt-12">Hackathons</p>
          <ul className="space-y-1.5 text-[15px]">
            {honours.map((h) => (
              <li key={h.name} className="flex justify-between gap-4 border-b border-dotted border-char/25 pb-1.5">
                <span className="font-medium">{h.name}</span>
                <span className="text-smoke">{h.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
