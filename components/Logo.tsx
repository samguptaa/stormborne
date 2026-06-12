import { cn } from '@/lib/utils';

const BOLT_PATH = 'M20.5 2 L6.5 17.5 L13.5 17.5 L10.5 30 L25.5 14.5 L18 14.5 Z';

type LogoProps = {
  className?: string;
  variant?: 'ink' | 'bone';
  size?: number;
};

/**
 * Stormborne lockup — monochrome.
 *
 * Single contrast colour: ink on light surfaces, bone on dark surfaces.
 * The bolt is a solid filled 6-vertex Z-path; the wordmark sits beside it,
 * sized at 55% of the mark height so the lockup stays balanced at any scale.
 */
export function Logo({ className, variant = 'ink', size = 30 }: LogoProps) {
  const color = variant === 'ink' ? '#0B0D10' : '#FAF7F2';

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <svg
        viewBox="0 0 32 32"
        width={size}
        height={size}
        aria-hidden
        className="shrink-0"
      >
        <path d={BOLT_PATH} fill={color} strokeLinejoin="round" />
      </svg>
      <span
        className="font-display leading-none tracking-[-0.02em]"
        style={{ color, fontSize: `${Math.round(size * 0.55)}px` }}
      >
        Stormborne
      </span>
    </div>
  );
}
