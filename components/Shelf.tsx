import type { CSSProperties } from 'react';
import type { Book } from '@/lib/shelf';

// Cloth-bound spine colours. Picked by hashing the title so a book keeps its colour between builds.
const CLOTH = ['#7a2e26', '#2d4a6b', '#3f5a3a', '#b08a3e', '#4b3b5c', '#1f1d1a', '#8a5a3b', '#5d6b70'];

function hash(s: string) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

export default function Shelf({ books }: { books: Book[] }) {
  return (
    <div className="shelf">
      <div className="shelf__books">
        {books.map((b) => {
          const h = hash(b.title);
          const style = {
            '--cloth': CLOTH[h % CLOTH.length],
            '--h': `${150 + (h % 60)}px`,
            '--w': `${30 + ((h >> 8) % 18)}px`,
          } as CSSProperties;
          return (
            <div key={b.title} className={`spine${b.reading ? ' spine--reading' : ''}`} style={style} title={`${b.title} — ${b.author}`}>
              <span className="spine__title">{b.title}</span>
              <span className="spine__author">{b.author.split(' ').at(-1)}</span>
            </div>
          );
        })}
        {books.length === 0 && (
          <p className="shelf__empty">
            Empty for now. Books in <code>forge/track/books.md</code> land here on the next build.
          </p>
        )}
      </div>
      <div className="shelf__plank" aria-hidden />
    </div>
  );
}
