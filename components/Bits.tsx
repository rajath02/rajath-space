import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';

/* Small physical objects reused across the mat. */

// A strip of embossed Dymo label tape.
export function Dymo({ children, as: Tag = 'span', color }: { children: ReactNode; as?: 'span' | 'h1' | 'h2'; color?: 'black' | 'red' | 'blue' }) {
  return <Tag className={`dymo${color && color !== 'black' ? ` dymo--${color}` : ''}`}>{children}</Tag>;
}

// A torn piece of masking tape. `at` places it on the parent's top edge.
export function Tape({ at = 'center', tilt = -3 }: { at?: 'center' | 'left' | 'right'; tilt?: number }) {
  return <span aria-hidden className={`tape tape--${at}`} style={{ '--tilt': `${tilt}deg` } as CSSProperties} />;
}

// A photo print: white border, taped down, caption written on the margin.
export function Print({ src, alt, caption, tilt = 0, href, tape = 'center', priority }: {
  src: string; alt: string; caption?: ReactNode; tilt?: number; href?: string; tape?: 'center' | 'left' | 'right'; priority?: boolean;
}) {
  const body = (
    <>
      <Tape at={tape} tilt={tilt * -1.5 - 2} />
      <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} />
      {caption && <span className="print__caption">{caption}</span>}
    </>
  );
  const style = { '--tilt': `${tilt}deg` } as CSSProperties;
  return href ? (
    <Link href={href} className="print print--link" style={style}>{body}</Link>
  ) : (
    <figure className="print" style={style}>{body}</figure>
  );
}
