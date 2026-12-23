'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const PX_PER_CM = 37.8; // CSS reference pixel: 96px per inch
// Only the intro is live for now; work, writing and shelf come back by adding their ids here.
const SECTIONS = ['about'] as const;

/* Everything that reacts to the reader: the //section label, the scroll dot on the top ruler,
 * the nav notch, paragraphs that light up as they pass the middle of the screen, stickers that
 * drift at their own speed, and a readout of where the pointer is on the mat. */
export default function Chrome({ sections = SECTIONS as readonly string[] }: { sections?: readonly string[] }) {
  const path = usePathname();
  const [active, setActive] = useState<string>(path === '/' ? 'about' : path.split('/')[1] ?? '');
  const [progress, setProgress] = useState(0);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  // Which section is on screen.
  useEffect(() => {
    if (path !== '/') { setActive(path.split('/')[1] ?? ''); return; }
    const els = sections.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path, sections]);

  // Paragraph spotlight: only the lines near the middle of the screen are fully lit.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-focus]');
    if (!els.length) return;
    document.documentElement.classList.add('focus-ready');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-lit', e.isIntersecting)),
      { rootMargin: '-38% 0px -38% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => { io.disconnect(); document.documentElement.classList.remove('focus-ready'); };
  }, [path]);

  // Scroll progress + sticker parallax, one rAF per frame.
  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const floats = [...document.querySelectorAll<HTMLElement>('[data-drift]')];
    let raf = 0;
    const tick = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
      if (!still) for (const el of floats) el.style.translate = `0 ${(-scrollY * Number(el.dataset.drift)).toFixed(1)}px`;
    };
    const onScroll = () => { raf ||= requestAnimationFrame(tick); };
    tick();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [path]);

  // Pointer readout, measured from the grid's origin so it agrees with the lines.
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const o = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--grid-origin')) || 0;
        setPos({ x: Math.max(0, e.clientX - o) / PX_PER_CM, y: Math.max(0, e.clientY - o) / PX_PER_CM });
      });
    };
    addEventListener('pointermove', onMove);
    return () => { removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <p className="label" aria-hidden>//{active}</p>
      <span className="progress" aria-hidden style={{ '--p': progress } as React.CSSProperties} />
      {pos && <p className="readout" aria-hidden>x {pos.x.toFixed(1)} · y {pos.y.toFixed(1)} cm</p>}
      <nav className="notch" aria-label="Sections">
        {sections.map((s) => (
          <Link key={s} href={`/#${s}`} className={s === active ? 'is-active' : undefined} aria-current={s === active ? 'true' : undefined}>
            {s}
          </Link>
        ))}
      </nav>
    </>
  );
}
