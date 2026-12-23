import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Project } from '@/lib/content';

// Hand-placed so the pile looks dropped, not laid out.
const LAY = [
  { r: -5, y: 18 }, { r: 3, y: 6 }, { r: -2, y: 24 }, { r: 6, y: 10 }, { r: -4, y: 30 },
];

/* A pile of manila-style folders that sticks to the bottom of the screen while the work section
 * is in view. One per project, plus the notes and the shelf. */
export default function Folders({ projects }: { projects: Project[] }) {
  const items = [
    ...projects.map((p) => ({ href: `/work/${p.slug}/`, tab: p.year, title: p.title, color: p.folder })),
    { href: '/#writing', tab: 'notes', title: 'Writing', color: '#efe6d2' },
    { href: '/#shelf', tab: 'books', title: 'Shelf', color: '#a48be6' },
  ];
  return (
    <div className="folders" aria-label="All work">
      {items.map((f, i) => {
        const l = LAY[i % LAY.length];
        return (
          <Link key={f.href} href={f.href} className="folder" style={{ '--c': f.color, '--r': `${l.r}deg`, '--y': `${l.y}px`, zIndex: i } as CSSProperties}>
            <span className="folder__tab">{f.tab}</span>
            <span className="folder__title">{f.title}</span>
          </Link>
        );
      })}
    </div>
  );
}
