import { ArrowUpRight, Mail } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import { profile } from '@/data/portfolio';

export default function Contact() {
  return (
    <section id="contact" className="section-pad pb-24">
      <div className="container-narrow border-y border-border/60 py-10 md:py-16">
        <p className="eyebrow">Contact</p>
        <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="max-w-4xl font-display text-5xl font-medium leading-[.9] tracking-[-.065em] md:text-7xl">
              Have a useful problem to solve?
            </h2>
            <p className="mt-7 max-w-xl leading-7 text-muted-foreground">
              I'm open to software engineering, full-stack, backend, and AI/ML internship conversations.
            </p>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 self-end rounded-lg bg-primary/10 px-5 py-3 text-lg font-medium text-primary transition hover:bg-primary/20 hover:text-accent"
          >
            <Mail className="h-4 w-4" /> {profile.email} <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-border/60 pt-5 font-mono text-xs uppercase tracking-[.12em] text-muted-foreground">
          <a
            className="rounded-lg border border-border/60 bg-surface/60 px-4 py-2 hover:bg-primary/5 transition hover:text-primary"
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="mr-1 inline h-3.5 w-3.5" /> GitHub
          </a>
          <a
            className="rounded-lg border border-border/60 bg-surface/60 px-4 py-2 hover:bg-primary/5 transition hover:text-primary"
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin className="mr-1 inline h-3.5 w-3.5" /> LinkedIn
          </a>
          <a
            href={profile.resumePath}
            download
            className="rounded-lg bg-primary/10 px-4 py-2 hover:bg-primary/20 transition"
          >
            Download résumé
          </a>
        </div>
      </div>
    </section>
  );
}