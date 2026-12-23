import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

/* Posts are markdown files in content/writing/, with a small frontmatter block:
 *   ---
 *   title: Why a cutting mat
 *   date: 2026-10-24
 *   draft: true
 *   ---
 */

const DIR = path.join(process.cwd(), 'content/writing');

export type Post = { slug: string; title: string; date: string; draft: boolean; excerpt: string; html: string };

// Cut at a word boundary so a card never ends mid-word.
const clip = (t: string, n: number) => (t.length <= n ? t : t.slice(0, t.lastIndexOf(' ', n)) + '…');

function parse(file: string): Post {
  const raw = fs.readFileSync(path.join(DIR, file), 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta: Record<string, string> = {};
  if (m) for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const body = m ? m[2] : raw;
  // first real paragraph: skip headings and all-italic asides
  const first = body.split(/\n\s*\n/).find((p) => p.trim() && !p.startsWith('#') && !/^\*[^*][\s\S]*\*$/.test(p.trim())) ?? '';
  return {
    slug: file.replace(/\.md$/, ''),
    title: meta.title ?? file,
    date: meta.date ?? '',
    draft: meta.draft === 'true',
    excerpt: clip(first.replace(/[*_`[\]]|\(.*?\)/g, '').trim(), 140),
    html: marked.parse(body, { async: false }),
  };
}

export function posts(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map(parse)
    .sort((a, b) => b.date.localeCompare(a.date));
}
