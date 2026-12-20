/**
 * The "files" shown in the hero editor. Each one is a short, syntax-highlighted
 * summary of a chapter, generated from src/data/site.ts so it never drifts from
 * the real content.
 */
import { education, hero, inProgress, bench, profile, roles, stack, work } from '@/data/site';

export type TokKind = 'k' | 's' | 'p' | 'f' | 'c' | 't' | 'n' | 'x';
export type Tok = [kind: TokKind, text: string];
export type Line = Tok[];

const k = (t: string): Tok => ['k', t];
const s = (t: string): Tok => ['s', `'${t.replace(/'/g, "\\'")}'`];
const p = (t: string): Tok => ['p', t];
const f = (t: string): Tok => ['f', t];
const c = (t: string): Tok => ['c', t];
const ty = (t: string): Tok => ['t', t];
const n = (t: string | number): Tok => ['n', String(t)];
const x = (t: string): Tok => ['x', t];

/* ── A tiny serializer: plain data → highlighted, Prettier-ish TypeScript ── */
type Val = string | number | boolean | Val[] | { [key: string]: Val | undefined };
const MAX = 66;
const width = (l: Line) => l.reduce((w, [, t]) => w + t.length, 0);

function inline(v: Val): Line | null {
  if (typeof v === 'string') return [s(v)];
  if (typeof v === 'number') return [n(v)];
  if (typeof v === 'boolean') return [k(String(v))];
  if (Array.isArray(v)) {
    if (v.some((i) => typeof i === 'object')) return null;
    const out: Line = [x('[')];
    v.forEach((i, idx) => {
      out.push(...inline(i)!);
      if (idx < v.length - 1) out.push(x(', '));
    });
    out.push(x(']'));
    return out;
  }
  return null;
}

/** Lines for a value; the first line is appended to whatever precedes it. */
function block(v: Val, pad: string, lead: number): Line[] {
  const one = inline(v);
  if (one && pad.length + lead + width(one) <= MAX) return [one];
  const inner = pad + '  ';
  // Long lists of plain strings: pack several per line instead of one each.
  if (Array.isArray(v) && v.every((i) => typeof i === 'string')) {
    const lines: Line[] = [[x('[')]];
    let cur: Line = [x(inner)];
    (v as string[]).forEach((str, idx) => {
      const tok = s(str);
      const sep = idx < v.length - 1 ? ', ' : ',';
      if (cur.length > 1 && width(cur) + tok[1].length + sep.length > MAX) {
        cur[cur.length - 1] = x(','); // trailing ', ' → ','
        lines.push(cur);
        cur = [x(inner)];
      }
      cur.push(tok, x(sep));
    });
    lines.push(cur);
    lines.push([x(pad + ']')]);
    return lines;
  }
  const entries: [string | null, Val][] = Array.isArray(v)
    ? v.map((i) => [null, i])
    : (Object.entries(v as object).filter(([, val]) => val !== undefined) as [string, Val][]);
  const lines: Line[] = [[x(Array.isArray(v) ? '[' : '{')]];
  for (const [key, val] of entries) {
    const head: Line = key === null ? [x(inner)] : [x(inner), p(key), x(': ')];
    const sub = block(val, inner, width(head) - inner.length);
    sub[0] = [...head, ...sub[0]];
    sub[sub.length - 1] = [...sub[sub.length - 1], x(',')];
    lines.push(...sub);
  }
  lines.push([x(pad + (Array.isArray(v) ? ']' : '}'))]);
  return lines;
}

function exportConst(name: string, value: Val, type?: string): Line[] {
  const head: Line = [k('export const '), f(name), ...(type ? [x(': '), ty(type)] : []), x(' = ')];
  const body = block(value, '', width(head));
  body[0] = [...head, ...body[0]];
  body[body.length - 1] = [...body[body.length - 1], x(';')];
  return body;
}

/* ── Files ── */
export type EditorFile = {
  name: string;
  /** Section the file summarises; `top` for the intro. */
  target: string;
  chapter: string;
  title: string;
  symbol: string;
  lang: string;
  summary: string;
  lines: Line[];
  binary?: boolean;
};

const toolCount = stack.reduce((sum, g) => sum + g.items.length, 0);
const camel = (str: string) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+(.)/g, (_, ch: string) => ch.toUpperCase())
    .replace(/[^a-zA-Z0-9]/g, '');

export const files: EditorFile[] = [
  {
    name: 'intro.tsx',
    target: 'top',
    chapter: '00',
    title: 'Introduction',
    symbol: 'developer',
    lang: 'TypeScript JSX',
    summary: "Hi, I'm Aman. Scroll to continue the story, or open any file on the left.",
    lines: [
      [c("// intro.tsx: hi, I'm Aman.")],
      [],
      ...exportConst('developer', {
        name: profile.name,
        role: 'Software Developer',
        studying: 'B.Tech CSE (AI) @ USICT, GGSIPU',
        experience: ['Data Science Intern @ GreenCell Mobility', 'AI/ML Intern @ AICTE Idea Lab'],
        focus: ['Backend systems', 'AI / ML', 'Full stack'],
        location: 'New Delhi, India',
        openTo: 'SWE, backend & AI/ML internships',
      }),
      [],
      [c('// my favourite part of building anything:')],
      [k('export function '), f('build'), x('('), p('idea'), x(': '), ty('Idea'), x(') {')],
      [x('  '), k('const '), p('contract'), x(' = '), f('defineAPI'), x('('), p('idea'), x(');')],
      [x('  '), k('const '), p('schema'), x(' = '), f('design'), x('('), p('contract'), x(');')],
      [x('  '), k('return '), f('ship'), x('('), p('schema'), x('); '), c('// something you can actually click')],
      [x('}')],
    ],
  },
  {
    name: 'about.tsx',
    target: 'about',
    chapter: '01',
    title: 'About me',
    symbol: 'about',
    lang: 'TypeScript JSX',
    summary: 'Who I am, what I study, and the things I keep coming back to.',
    lines: [
      [c('// about.tsx: the short version')],
      [],
      ...exportConst('about', {
        name: profile.name,
        basedIn: 'New Delhi, India',
        education: { degree: 'B.Tech CSE (AI)', college: 'USICT, GGSIPU', graduating: Number(education.expected.match(/\d{4}/)?.[0] ?? 2028) },
        roles: ['Software engineer', 'Full-stack developer', 'AI/ML enthusiast'],
        interests: ['Software development', 'AI / ML', 'Full-stack engineering', 'Creative coding', 'Building products'],
        learnedMostBy: 'building things',
      }),
      [],
      [c('// ask me about PostGIS.')],
    ],
  },
  {
    name: 'projects.tsx',
    target: 'work',
    chapter: '02',
    title: 'Selected work',
    symbol: 'projects',
    lang: 'TypeScript JSX',
    summary: `${work.length} case studies (${work.map((w) => w.title).join(', ')}), plus ${inProgress.map((i) => i.title).join(', ')} in progress.`,
    lines: [
      [c(`// projects.tsx: ${work.length} case studies, each in its own colour world`)],
      [],
      ...exportConst(
        'projects',
        work.map((w) => ({ name: w.title, problem: w.oneLiner, stack: w.stack.slice(0, 4), badge: w.badge })),
        'Project[]',
      ),
      [],
      ...exportConst('inProgress', inProgress.map((i) => i.title)),
      ...exportConst('onTheBench', bench),
    ],
  },
  {
    name: 'experience.tsx',
    target: 'experience',
    chapter: '03',
    title: 'Experience',
    symbol: 'experience',
    lang: 'TypeScript JSX',
    summary: `${roles.length} roles (two internships in 2026 and the placement cell), my degree, and three hackathon results.`,
    lines: [
      [c("// experience.tsx: where I've been doing the work")],
      [],
      ...exportConst(
        'experience',
        roles.map((r) => ({ role: r.role, at: r.org.split(' / ')[0], when: r.period ?? 'dates to be added' })),
        'Role[]',
      ),
      [],
      ...exportConst('hackathons', { algoVerse2025: 'Top 70 of 3,300+', eclipse6: 'Top 15', trivizardathon: 'Finale' }),
    ],
  },
  {
    name: 'skills.ts',
    target: 'stack',
    chapter: '04',
    title: 'Tech stack',
    symbol: 'stack',
    lang: 'TypeScript',
    summary: `${toolCount} tools in ${stack.length} groups. No ratings, only tools backed by real work.`,
    lines: [
      [c('// skills.ts: no percentage bars, just what I have actually used')],
      [],
      ...exportConst('stack', Object.fromEntries(stack.map((g) => [camel(g.group), g.items]))),
    ],
  },
  {
    name: 'contact.tsx',
    target: 'contact',
    chapter: '05',
    title: 'Contact',
    symbol: 'contact',
    lang: 'TypeScript JSX',
    summary: `${hero.availability}. Email is the fastest way to reach me.`,
    lines: [
      [c("// contact.tsx: let's build something meaningful.")],
      [],
      ...exportConst('contact', {
        email: profile.email,
        github: 'github.com/amank07-debug',
        linkedin: 'linkedin.com/in/aman-kumar-debug',
        leetcode: 'leetcode.com/u/amankumar2019',
        resume: profile.resumePath,
        openTo: hero.availability,
        timezone: 'Asia/Kolkata',
      }),
    ],
  },
  {
    name: 'resume.pdf',
    target: 'experience',
    chapter: '—',
    title: 'Résumé',
    symbol: 'resume.pdf',
    lang: 'PDF',
    summary: 'One page: education, experience, projects and skills.',
    lines: [],
    binary: true,
  },
];

export const fileByName = (name: string) => files.find((fl) => fl.name === name) ?? files[0];
