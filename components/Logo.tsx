import { cn } from '@/lib/utils';

export function Logo({ className, variant = 'ink' }: { className?: string; variant?: 'ink' | 'bone' }) {
  const fill = variant === 'ink' ? '#0B0D10' : '#FAF7F2';
  const bolt = '#E8FF52';
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <svg viewBox="0 0 28 28" width="22" height="22" aria-hidden>
        <path d="M14 1 L4 16 H11 L9 27 L24 11 H17 L19 1 Z" fill={bolt} stroke={fill} strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      <span
        className="font-display text-[1.25rem] leading-none tracking-[-0.02em]"
        style={{ color: fill }}
      >
        Stormborne
      </span>
    </div>
  );
}
