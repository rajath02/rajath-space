import type { CSSProperties } from 'react';
import { inked } from '@/components/Ink';
import Sticker, { StickerDefs, type StickerSpec } from '@/components/Sticker';
import { site } from '@/lib/content';

// Patches scattered down both sides of the intro. x/y are % of the section; drift is parallax speed.
const STICKERS: (StickerSpec & { side: 'l' | 'r'; x: number; y: number; w: number; r: number; drift: number })[] = [
  { shape: 'shield', lines: ['MADE', 'BY HAND'], fill: '#1c1c1e', edge: '#f1ead9', ink: '#f1ead9', side: 'l', x: 1, y: 3, w: 150, r: -8, drift: 0.12 },
  { shape: 'burst', lines: ['PAPER', 'PHYSICS'], fill: '#e8508f', edge: '#5a1a3a', ink: '#fff3c4', side: 'l', x: 12, y: 15, w: 190, r: 9, drift: 0.22 },
  { shape: 'circle', lines: ['LOCAL', 'HOST', 'HERO'], fill: '#f2784b', edge: '#7a2a12', ink: '#fff6e0', side: 'l', x: 2, y: 34, w: 170, r: -12, drift: 0.08 },
  { shape: 'pill', lines: ['THREE.JS'], fill: '#f5c842', edge: '#3b2a00', ink: '#2a1f00', side: 'l', x: 9, y: 55, w: 210, r: 6, drift: 0.18 },
  { shape: 'hex', lines: ['PIN', 'WALL'], fill: '#d23a2e', edge: '#f5e7c8', ink: '#f5e7c8', side: 'r', x: 2, y: 4, w: 160, r: 10, drift: 0.16 },
  { shape: 'circle', lines: ['0.00 PX', 'OFF'], size: 23, fill: '#f5ecd6', edge: '#1c3f7a', ink: '#1c3f7a', side: 'r', x: 5, y: 17, w: 180, r: -6, drift: 0.26 },
  { shape: 'burst', lines: ['NO', 'TEMPLATES'], fill: '#2fb37a', edge: '#0d3b26', ink: '#eafff3', side: 'r', x: 1, y: 31, w: 200, r: -14, drift: 0.1 },
  { shape: 'shield', lines: ['SHIPS', 'IT'], fill: '#7b5cd6', edge: '#24164f', ink: '#fff', side: 'r', x: 6, y: 62, w: 140, r: 7, drift: 0.2 },
];

export default function Home() {
  return (
    <main className="board">
      <StickerDefs />

      <section id="about" className="intro" aria-labelledby="about-h">
        <div className="intro__stickers" aria-hidden>
          {STICKERS.map(({ side, x, y, w, r, drift, ...spec }) => (
            <div
              key={spec.lines.join()}
              className="intro__sticker"
              data-drift={drift}
              style={{ [side === 'l' ? 'left' : 'right']: `${x}%`, top: `${y}%`, width: w, '--r': `${r}deg` } as CSSProperties}
            >
              <Sticker spec={spec} />
            </div>
          ))}
        </div>

        <div className="intro__text">
          <h1 id="about-h" className="intro__hello" data-focus>
            {site.intro.map((l) => <span key={l}>{l}</span>)}
          </h1>
          {site.bio.map((p) => (
            <div className="intro__para" key={p.text} data-focus>
              <p>{inked(p.text)}</p>
              {p.note && <span className="scribble">← {p.note}</span>}
            </div>
          ))}
        </div>
      </section>

      <p className="sign-off">cut on the mat · {new Date().getFullYear()}</p>
    </main>
  );
}
