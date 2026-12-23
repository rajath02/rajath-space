/*
 * Everything the site says about you lives here. Edit freely — the layout reads from it.
 * Lines marked DRAFT are Claude's first pass and want your own words.
 */

export const site = {
  name: 'Rajath',
  handle: 'rajath·space',
  // DRAFT — rewrite in your own voice. ==phrase== gets a yellow marker underline;
  // `note` is a handwritten scribble in the margin beside that paragraph.
  intro: ['Hello,', "I'm Rajath."],
  bio: [
    { text: 'I build interfaces you can ==almost touch==.' },
    { text: 'Magazines whose pages curl under your finger, an aircraft carrier that rolls with the swell, a wall you pin your heroes to.' },
    { text: 'I care most about the part people skip: the ==half-second after you let go==. The settle, the shadow, the way a page lands flat instead of snapping into place.', note: 'my favourite bit' },
    { text: 'Most of it starts with a reference image and a stubborn question — could the browser do that? With enough geometry, it usually can.' },
    { text: 'This is the ==mat where those things get cut==.' },
  ] as { text: string; note?: string }[],
  // Links render only when filled in. e.g. { label: 'GitHub', href: 'https://github.com/…' }
  links: [] as { label: string; href: string }[],
};

// What's on the bench right now. Short lines; a sticky note only holds so much.
export const now = [
  'Building this site',
  'Waiting on a verdict for the Rafale model in Carrier Studio',
  'Climbing the inspotrage wall one Polaroid at a time',
];

export type Shot = { src: string; alt: string; caption?: string };

export type Project = {
  slug: string;
  title: string;
  year: string;
  line: string; // one sentence, for the print caption
  stack: string[];
  status: string;
  note: string; // handwritten scribble under the screenshot
  folder: string; // folder colour in the pile at the end of the work section
  shots: Shot[]; // first one is the cover print
  about: string[];
  details: { name: string; text: string }[];
};

export const projects: Project[] = [
  {
    slug: 'carrier-studio',
    title: 'Carrier Studio',
    year: '2026',
    line: 'An aircraft carrier underway in a procedural sea, with two Rafales flying the circuit.',
    stack: ['Three.js', 'React 19', 'TypeScript', 'Vite'],
    status: 'v0.3 · local',
    note: 'yes, the ship actually rolls',
    folder: '#f2784b',
    shots: [
      { src: '/work/carrier-fleet.png', alt: 'A grey aircraft carrier cutting a white wake through a dark sea', caption: 'carrier ops, 2× speed' },
      { src: '/work/carrier-rafale.png', alt: 'A black-and-grey Rafale model in the aircraft studio', caption: 'the Rafale studio' },
    ],
    about: [
      'A floating airfield in motion. The carrier heaves, rolls and pitches on a fixed-step damped buoyancy model while two Rafales run continuous launch, flight, landing and taxi loops off its deck.',
      'The aircraft is a procedural reconstruction from a single top-view photograph — delta wings, canards, single fin, twin exhausts, canopy and refuelling probe — checked against the published dimensions.',
    ],
    details: [
      { name: 'Motion', text: 'Choreographed flight paths with launch and arrestor acceleration and coordinated bank angles; the camera orbit runs independently of operations.' },
      { name: 'Sea', text: 'A custom water and wake shader. The wake follows the hull, the hull follows the waves.' },
      { name: 'Studio', text: 'Perspective, top, side and rear views, a lighting control, retractable landing gear, and a side-by-side compare against the reference image.' },
      { name: 'Interface', text: 'Built from real UIArc source components, in a strict black-and-grey finish.' },
    ],
  },
  {
    slug: 'paper-mono',
    title: 'Paper Mono',
    year: '2026',
    line: 'A type specimen magazine you turn by hand — the paper bends, it does not rotate.',
    stack: ['Three.js', 'React', 'Vite', 'Playwright'],
    status: 'prototype · local',
    note: 'hold a corner and it riffles',
    folder: '#f5c842',
    shots: [
      { src: '/work/mono-spread.png', alt: 'An open magazine spread set in large mono type over an illustration of a fox', caption: 'spread 14–15' },
      { src: '/work/mono-drag.png', alt: 'A magazine page curling mid-turn', caption: 'mid-turn' },
    ],
    about: [
      'An interactive reading of the Paper Mono specimen. Each sheet is subdivided and double-sided, and a turn integrates angles along its length so the page curls like paper instead of swinging like a card.',
      'An independent implementation, inspired by paper.design/mono — not a copy of its engine.',
    ],
    details: [
      { name: 'Physics', text: 'Damped springs with release momentum and a delayed corner response. Short drags settle back; landings are flat, with no visible readjustment.' },
      { name: 'Riffle', text: 'Hold an edge and several sheets lift and bend independently, overlapping like a thumb riffling a real magazine, until you let go.' },
      { name: 'Paper', text: 'Grain, ink-dependent gloss, binding curvature and fine page edges — lit, not faked with cursor glare.' },
      { name: 'Access', text: 'Keyboard turns, reduced-motion cadence, single-page mobile reading, and an image fallback without WebGL.' },
    ],
  },
  {
    slug: 'inspotrage',
    title: 'inspotrage',
    year: '2026',
    line: 'A pin wall of the people I admire — and the people they admired, as far back as it goes.',
    stack: ['Next.js', 'React 19', 'TypeScript', 'SVG'],
    status: 'running · local',
    note: 'every pin lands in a hole',
    folder: '#ef8fb1',
    shots: [
      { src: '/work/inspotrage.png', alt: 'Polaroids of people pinned to a pegboard, joined by red thread to a Polaroid of Rajath', caption: 'the wall' },
    ],
    about: [
      "Seeded by Austin Kleon's Steal Like an Artist: take one person whose work you love, find the people they loved, and climb the tree. The wall is that climb, made visible.",
      'Every person is a Polaroid with their name on the chin. Click one and you land on their wall — their work, and the people they pinned up.',
    ],
    details: [
      { name: 'Pegboard', text: 'A 13px dot lattice, and every pushpin snaps into a hole — measured at 0.00px off on both axes.' },
      { name: 'Thread', text: 'Red rope hangs between pins with real sag, so lineage reads at a glance.' },
      { name: 'Pins', text: 'Inline SVG pushpins with their own tilt and a shadow that follows it — no baked-in stock photo.' },
    ],
  },
];
