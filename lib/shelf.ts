import fs from 'node:fs';
import path from 'node:path';

/* The shelf reads forge's own tracker, track/books.md, at build time — one source of truth.
 * Override the location with FORGE_DIR if the site ever moves out of forge/projects/. */

export type Book = { title: string; author: string; reading: boolean };

const FILE = path.join(process.env.FORGE_DIR ?? path.join(process.cwd(), '../..'), 'track/books.md');

function rows(md: string, heading: string): string[][] {
  const section = md.split(/^## /m).find((s) => s.startsWith(heading));
  if (!section) return [];
  return section
    .split('\n')
    .filter((l) => l.trim().startsWith('|'))
    .slice(2) // header + divider
    .map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()))
    .filter((c) => c[0]);
}

export function books(): Book[] {
  if (!fs.existsSync(FILE)) return [];
  const md = fs.readFileSync(FILE, 'utf8');
  return [
    ...rows(md, 'Reading').map(([title, author]) => ({ title, author, reading: true })),
    ...rows(md, 'Finished').map(([title, author]) => ({ title, author, reading: false })),
  ];
}
