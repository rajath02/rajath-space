import Link from 'next/link';
import { Tape } from '@/components/Bits';

export default function NotFound() {
  return (
    <main className="bench">
      <article className="sheet lost">
        <Tape at="center" tilt={3} />
        <p className="lost__big">404</p>
        <p>Nothing cut at this spot on the mat.</p>
        <Link href="/" className="back">← back to the bench</Link>
      </article>
    </main>
  );
}
