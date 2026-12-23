import type { CSSProperties } from 'react';

/* Embroidered patches, drawn in SVG: a merrowed edge, a twill fill, a running stitch inside the
 * edge and raised lettering. One shape outline is reused for every layer, scaled about its centre. */

type Shape = 'circle' | 'hex' | 'shield' | 'burst' | 'pill';

export type StickerSpec = {
  shape: Shape;
  lines: string[];
  fill: string;
  edge: string;
  ink: string;
  size?: number; // letter size in viewBox units, when the default is too big for the words
};

const BOX: Record<Shape, [number, number]> = { circle: [200, 200], hex: [200, 200], shield: [180, 210], burst: [210, 210], pill: [260, 120] };

function burst(cx: number, cy: number, points: number, outer: number, inner: number) {
  return Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI * i) / points - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
}

function Outline({ shape, ...rest }: { shape: Shape } & React.SVGProps<SVGElement>) {
  const p = rest as React.SVGProps<SVGPathElement>;
  switch (shape) {
    case 'circle': return <circle cx={100} cy={100} r={96} {...(p as React.SVGProps<SVGCircleElement>)} />;
    case 'hex': return <polygon points="100,4 184,52 184,148 100,196 16,148 16,52" {...(p as React.SVGProps<SVGPolygonElement>)} />;
    case 'shield': return <path d="M90 4 L174 30 V104 C174 156 136 190 90 206 C44 190 6 156 6 104 V30 Z" {...p} />;
    case 'burst': return <polygon points={burst(105, 105, 14, 101, 86)} {...(p as React.SVGProps<SVGPolygonElement>)} />;
    case 'pill': return <rect x={4} y={4} width={252} height={112} rx={56} {...(p as React.SVGProps<SVGRectElement>)} />;
  }
}

export function StickerDefs() {
  return (
    <svg width="0" height="0" aria-hidden style={{ position: 'absolute' }}>
      <defs>
        <pattern id="twill" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width="5" height="5" fill="transparent" />
          <rect width="2.2" height="5" fill="rgb(0 0 0 / 0.16)" />
        </pattern>
        <radialGradient id="sheen" cx="30%" cy="22%" r="80%">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.22" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export default function Sticker({ spec, style, className }: { spec: StickerSpec; style?: CSSProperties; className?: string }) {
  const [w, h] = BOX[spec.shape];
  const inset = (k: number) => `translate(${w / 2} ${h / 2}) scale(${k}) translate(${-w / 2} ${-h / 2})`;
  const size = spec.size ?? (spec.lines.length > 2 ? 22 : spec.shape === 'pill' ? 34 : 27);
  const lead = size * 1.05;
  const top = h / 2 - ((spec.lines.length - 1) * lead) / 2;
  return (
    <svg className={`sticker ${className ?? ''}`} style={style} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={spec.lines.join(' ')}>
      <Outline shape={spec.shape} fill={spec.edge} />
      <g transform={inset(0.9)}>
        <Outline shape={spec.shape} fill={spec.fill} />
        <Outline shape={spec.shape} fill="url(#twill)" />
      </g>
      <g transform={inset(0.82)}>
        <Outline shape={spec.shape} fill="none" stroke="rgb(255 255 255 / 0.55)" strokeWidth={2.2} strokeDasharray="5 4" />
      </g>
      <g style={{ fontFamily: 'var(--font-round)', fontWeight: 900 }} textAnchor="middle" dominantBaseline="central">
        {spec.lines.map((l, i) => (
          <text key={l} x={w / 2} y={top + i * lead} fontSize={size} letterSpacing="0.02em" fill={spec.ink} stroke={spec.fill} strokeWidth={3.2} paintOrder="stroke" strokeLinejoin="round">
            {l}
          </text>
        ))}
      </g>
      <Outline shape={spec.shape} fill="url(#sheen)" />
    </svg>
  );
}
