import type { Metadata } from 'next';
import { Caveat, IBM_Plex_Mono, Nanum_Pen_Script, Newsreader, Nunito } from 'next/font/google';
import Chrome from '@/components/Chrome';
import Frame from '@/components/Frame';
import './globals.css';

const round = Nunito({ subsets: ['latin'], variable: '--font-round', weight: ['500', '700', '900'] });
const note = Nanum_Pen_Script({ subsets: ['latin'], variable: '--font-note', weight: '400' });
const hand = Caveat({ subsets: ['latin'], variable: '--font-hand', weight: ['500', '700'] });
const mono = IBM_Plex_Mono({ subsets: ['latin'], variable: '--font-mono', weight: ['400', '600'] });
const serif = Newsreader({ subsets: ['latin'], variable: '--font-serif', style: ['normal', 'italic'] });

export const metadata: Metadata = {
  title: { default: 'rajath·space', template: '%s · rajath·space' },
  description: 'Interfaces you can almost touch — the work and notes of Rajath.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${round.variable} ${note.variable} ${hand.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <Frame />
        {children}
        <Chrome />
      </body>
    </html>
  );
}
