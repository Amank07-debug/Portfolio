import { ArrowUpRight } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import { projects } from '@/data/portfolio';

function ProjectVisual({ kind, title }: { kind: string; title: string }) {
  const labels = kind === 'data-grid' ? ['ROLE ACCESS', 'MEMBERSHIP', 'NEARBY'] : kind === 'map-grid' ? ['AQI', 'HEAT', 'GREEN'] : ['SENSOR', 'MODEL', 'ALERT'];
  return (
    <div
      className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border/60 bg-dark-surface p-4 sm:p-6"
      aria-label={`${title} technical study`}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(hsl(180 75% 60% / .2) 1px, transparent 1px), linear-gradient(90deg, hsl(180 75% 60% / .2) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[.16em] text-primary">
          <span>PROJECT STUDY</span>
          <span>01—03</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {labels.map((label, index) => (
            <div key={label} className="rounded-lg border border-border/60 bg-surface/60 p-2.5 backdrop-blur-sm sm:p-3">
              <span className="block font-mono text-[9px] tracking-wider text-muted-foreground">{label}</span>
              <span className="mt-3 block h-1.5 rounded-full bg-primary" style={{ width: `${45 + index * 20}%` }} />
            </div>
          ))}
        </div>
        <div className="max-w-[80%] border-l-2 border-accent pl-3 font-display text-xl font-medium leading-tight text-foreground sm:text-3xl">
          {title}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section-pad pt-12">
      <div className="container-narrow">
        <div className="mb-14 grid gap-5 md:grid-cols-[.45fr_1fr] md:items-end">
          <p className="eyebrow">Selected work</p>
          <div>
            <h2 className="font-display text-4xl font-medium leading-[.95] tracking-[-.055em] md:text-6xl">
              A few practical problems I have chosen to work through.
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">
              No decorative mockups here: these are technical studies because project screenshots are not yet included in this repository.
            </p>
          </div>
        </div>
        <div className="editorial-rule">
          {projects.map((project, index) => (
            <article key={project.id} className="grid gap-7 border-b border-border/60 py-10 md:grid-cols-2 md:gap-12 md:py-16">
              <div className={index % 2 ? 'md:order-2' : ''}>
                <ProjectVisual kind={project.visual} title={project.title} />
              </div>
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-border/60 pb-3 font-mono text-[11px] tracking-[.15em] text-muted-foreground">
                    <span>{project.number}</span>
                    <span>{project.type}</span>
                  </div>
                  <h3 className="mt-7 font-display text-4xl font-medium tracking-[-.05em]">{project.title}</h3>
                  {project.badge && (
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[.14em] text-accent">{project.badge}</p>
                  )}
                  <p className="mt-6 text-lg leading-8 text-foreground/85">{project.statement}</p>
                  <p className="mt-5 rounded-xl border-l-2 border-primary/60 bg-surface/40 px-4 py-3 text-sm leading-6 text-muted-foreground">
                    <span className="font-medium text-foreground">My contribution. </span>{project.contribution}
                  </p>
                </div>
                <div className="mt-8">
                  <div className="flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider">
                    {project.tech.map(tech => (
                      <span key={tech} className="rounded-full border border-border/60 bg-surface/60 px-3 py-1 text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary/20 px-4 py-2.5 text-sm font-medium text-primary transition hover:bg-primary/30"
                  >
                    <Github className="h-4 w-4" /> Source profile <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}