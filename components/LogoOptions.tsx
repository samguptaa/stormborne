/**
 * Seven candidate logo directions for Stormborne. Each is a self-contained
 * SVG component that takes a size + variant. The lab page renders them all
 * at multiple sizes; once one is picked, we replace `components/Logo.tsx`
 * with that variant.
 *
 * All marks share the same 32×32 viewBox so they're directly comparable
 * and they all use the same canonical bolt path where applicable.
 */

const BOLT_PATH = 'M20.5 2 L6.5 17.5 L13.5 17.5 L10.5 30 L25.5 14.5 L18 14.5 Z';

type MarkProps = { size?: number; variant?: 'ink' | 'bone' };

const INK = '#0B0D10';
const BONE = '#FAF7F2';
const BOLT_YELLOW = '#E8FF52';
const STORM = '#5B5BFF';
const STORM_DEEP = '#3A38C7';

export type LogoOption = {
  id: string;
  name: string;
  tag: string;
  description: string;
  Mark: (p: MarkProps) => JSX.Element;
};

export const logoOptions: LogoOption[] = [
  {
    id: '01',
    name: 'Aurora Bolt',
    tag: 'Gradient · aura · sheen',
    description:
      'Five-stop vertical gradient from lightning-yellow into deep storm-violet, with a blurred outer aura and a faint specular highlight. The most expressive option — feels alive at any size.',
    Mark: Aurora
  },
  {
    id: '02',
    name: 'Mono Disc',
    tag: 'Iconic · sticker-confident',
    description:
      'Flat bolt-yellow bolt centred inside a solid ink disc. Reads instantly at favicon scale, photocopies perfectly, looks great as a foil-stamp on print.',
    Mark: MonoDisc
  },
  {
    id: '03',
    name: 'Hairline',
    tag: 'Outline · editorial',
    description:
      'A thin single-weight stroke, no fill. The most restrained option — quietly premium, fits an editorial brand. Pairs well with the Instrument Serif wordmark.',
    Mark: Hairline
  },
  {
    id: '04',
    name: 'Two-Tone',
    tag: 'Bauhaus · hard split',
    description:
      'Hard horizontal split at the bolt’s waist — yellow top, storm-violet bottom, no gradient. Graphic, confident, very legible at any size.',
    Mark: TwoTone
  },
  {
    id: '05',
    name: 'Inkwell',
    tag: 'Solid · soft bevel',
    description:
      'Single solid bolt in ink with a subtle inner shadow giving it dimension. The most architectural choice — quiet, grown-up, prints in a single colour without losing character.',
    Mark: Inkwell
  },
  {
    id: '06',
    name: 'Cipher S',
    tag: 'Monogram · S+bolt',
    description:
      'A serif "S" with the diagonal turned into a lightning bolt. A monogram that earns its place — distinctive, memorable, works in profile-photo size.',
    Mark: CipherS
  },
  {
    id: '07',
    name: 'Wordmark',
    tag: 'Typography only',
    description:
      'No bolt graphic — just a refined display-serif wordmark with a tiny bolt cut into the dot of the "i" position. For when the brand is mature enough to stand on letterforms alone.',
    Mark: Wordmark
  }
];

// ─── 01 · Aurora Bolt ─────────────────────────────────────────────────────────

function Aurora({ size = 32 }: MarkProps) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden className="overflow-visible">
      <defs>
        <linearGradient id="o1-grad" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFFB66" />
          <stop offset="38%" stopColor="#E8FF52" />
          <stop offset="50%" stopColor="#C6BBFF" />
          <stop offset="72%" stopColor="#7A6BFF" />
          <stop offset="100%" stopColor="#4B40E8" />
        </linearGradient>
        <linearGradient id="o1-sheen" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <filter id="o1-aura" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="0.9" />
        </filter>
      </defs>
      <path d={BOLT_PATH} fill={STORM} opacity="0.32" filter="url(#o1-aura)" />
      <path
        d={BOLT_PATH}
        fill="url(#o1-grad)"
        stroke="#2A2393"
        strokeWidth="0.45"
        strokeOpacity="0.55"
        strokeLinejoin="round"
      />
      <path d={BOLT_PATH} fill="url(#o1-sheen)" />
    </svg>
  );
}

// ─── 02 · Mono Disc ───────────────────────────────────────────────────────────

function MonoDisc({ size = 32, variant = 'ink' }: MarkProps) {
  const disc = variant === 'ink' ? INK : BONE;
  const bolt = variant === 'ink' ? BOLT_YELLOW : INK;
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden>
      <circle cx="16" cy="16" r="15" fill={disc} />
      <g transform="translate(0.5, 0)">
        <path d={BOLT_PATH} fill={bolt} transform="translate(0,0) scale(0.78) translate(4.5, 4.5)" />
      </g>
    </svg>
  );
}

// ─── 03 · Hairline ────────────────────────────────────────────────────────────

function Hairline({ size = 32, variant = 'ink' }: MarkProps) {
  const stroke = variant === 'ink' ? INK : BONE;
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden>
      <path
        d={BOLT_PATH}
        fill="none"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="20.5" cy="2" r="1.2" fill={BOLT_YELLOW} stroke={stroke} strokeWidth="0.6" />
    </svg>
  );
}

// ─── 04 · Two-Tone ────────────────────────────────────────────────────────────

function TwoTone({ size = 32 }: MarkProps) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden>
      <defs>
        <clipPath id="o4-clip">
          <path d={BOLT_PATH} />
        </clipPath>
      </defs>
      {/* Top half — yellow */}
      <rect x="0" y="0" width="32" height="16" fill={BOLT_YELLOW} clipPath="url(#o4-clip)" />
      {/* Bottom half — storm */}
      <rect x="0" y="16" width="32" height="16" fill={STORM} clipPath="url(#o4-clip)" />
      <path
        d={BOLT_PATH}
        fill="none"
        stroke={INK}
        strokeWidth="0.6"
        strokeOpacity="0.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── 05 · Inkwell ─────────────────────────────────────────────────────────────

function Inkwell({ size = 32, variant = 'ink' }: MarkProps) {
  const main = variant === 'ink' ? INK : BONE;
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden>
      <defs>
        <linearGradient id="o5-bevel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={variant === 'ink' ? '0.18' : '0'} />
          <stop offset="60%" stopColor="#000000" stopOpacity={variant === 'ink' ? '0' : '0.18'} />
          <stop offset="100%" stopColor="#000000" stopOpacity={variant === 'ink' ? '0.22' : '0.3'} />
        </linearGradient>
      </defs>
      <path d={BOLT_PATH} fill={main} />
      <path d={BOLT_PATH} fill="url(#o5-bevel)" />
      {/* A tiny bolt-yellow dot at the spark point */}
      <circle cx="20.5" cy="2.3" r="1" fill={BOLT_YELLOW} />
    </svg>
  );
}

// ─── 06 · Cipher S ────────────────────────────────────────────────────────────

function CipherS({ size = 32, variant = 'ink' }: MarkProps) {
  const frame = variant === 'ink' ? INK : BONE;
  const inverse = variant === 'ink' ? BONE : INK;
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden>
      <rect x="0.5" y="0.5" width="31" height="31" rx="7" fill={frame} />
      {/* Stylised S where the middle diagonal is a bolt */}
      <g transform="translate(6, 5)">
        {/* Top bar of the S */}
        <path d="M0 3 Q0 0 4 0 H16 V4 H6 Q4 4 4 6 V8 H12 L7 14 H16 Q20 14 20 17 V19 Q20 22 16 22 H4 V18 H14 Q16 18 16 16 V15 H8 L13 8 H4 Q0 8 0 5 Z" fill={inverse} />
      </g>
      {/* Bolt-yellow spark cutting through */}
      <path
        d="M22 4 L14 14 H17 L15 23 L23 13 H20 L22 4 Z"
        fill={BOLT_YELLOW}
        stroke={frame}
        strokeWidth="0.4"
        strokeLinejoin="round"
        opacity="0.95"
      />
    </svg>
  );
}

// ─── 07 · Wordmark only ───────────────────────────────────────────────────────

function Wordmark({ size = 32, variant = 'ink' }: MarkProps) {
  // This option has no separate mark; the wordmark stands alone. We render
  // a small bolt accent for compatibility with the comparison grid, but in
  // production this option would replace the entire <Logo /> component with
  // a pure-type lockup.
  const ink = variant === 'ink' ? INK : BONE;
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden>
      <text
        x="50%"
        y="58%"
        textAnchor="middle"
        fontFamily="serif"
        fontStyle="italic"
        fontWeight="500"
        fontSize="22"
        fill={ink}
      >
        S
      </text>
      <path
        d="M21 7 L17 13 H19 L18 19 L22 13 H20 L21 7 Z"
        fill={BOLT_YELLOW}
        stroke={ink}
        strokeWidth="0.3"
      />
    </svg>
  );
}

/** Full wordmark lockup helper for option 07 — used by the lab page. */
export function WordmarkLockup({ size = 30, variant = 'ink' }: MarkProps) {
  const ink = variant === 'ink' ? INK : BONE;
  return (
    <span
      className="font-display leading-none tracking-[-0.025em] inline-flex items-baseline gap-0"
      style={{ color: ink, fontSize: `${Math.round(size * 0.95)}px` }}
    >
      Storm
      <svg
        viewBox="0 0 12 28"
        width={Math.round(size * 0.42)}
        height={Math.round(size * 0.95)}
        aria-hidden
        style={{ display: 'inline-block', verticalAlign: 'baseline', transform: 'translateY(8%)' }}
      >
        <path
          d="M8 2 L1 14 H4.5 L3 22 L11 12 H7 L8 2 Z"
          fill={BOLT_YELLOW}
          stroke={ink}
          strokeWidth="0.6"
          strokeLinejoin="round"
        />
      </svg>
      borne
    </span>
  );
}
