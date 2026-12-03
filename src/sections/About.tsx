import { education, profile } from '@/data/portfolio';

export default function About() {
  return (
    <section id="about" className="section-pad pt-12 pb-20">
      <div className="container-narrow">
        <div className="editorial-rule pt-8">
          <p className="eyebrow">About</p>
          <div>
            <p className="max-w-3xl font-display text-3xl font-medium leading-[1.12] tracking-[-.04em] md:text-5xl">
              {profile.summary}
            </p>
            <div className="mt-12 grid gap-8 border-t border-border/60 pt-6 sm:grid-cols-2">
              <div>
                <p className="eyebrow">Education</p>
                <p className="mt-3 font-medium">{education.degree}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {education.institution}
                </p>
                <p className="mt-3 font-mono text-xs text-primary">
                  {education.expected}
                </p>
              </div>
              <div>
                <p className="eyebrow">What I care about</p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Clear interfaces, dependable API contracts, and shaping data into decisions
                  people can actually use.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}