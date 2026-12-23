import type { ReactNode } from 'react';

// "a ==marked phrase== here" → text with a hand-drawn yellow underline under the marked phrase.
export function inked(text: string): ReactNode[] {
  return text.split(/==(.+?)==/g).map((part, i) => (i % 2 ? <mark key={i} className="ink">{part}</mark> : part));
}
