import type { Metadata } from 'next';
import { logoOptions, WordmarkLockup } from '@/components/LogoOptions';

export const metadata: Metadata = {
  title: 'Logo lab',
  description: 'Internal page — pick a Stormborne logo direction.',
  robots: { index: false, follow: false }
};

const sizes = [
  { label: 'Nav (30 px)', size: 30 },
  { label: 'Medium (56 px)', size: 56 },
  { label: 'Hero (120 px)', size: 120 }
];

export default function LogoLab() {
  return (
    <div className="pt-32 pb-24">
      <div className="container-page">
        <div className="pill mb-6">Internal · logo lab</div>
        <h1 className="font-display text-display-lg max-w-[20ch]">
          Pick a direction.<br />
          <span className="italic text-storm">Seven candidates.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink/70">
          Each option is rendered at three sizes and on both light and dark
          backgrounds so you can see how it behaves in the nav, a hero, and a
          dark footer. Pick by ID (e.g. “let’s go with 03”) and I’ll wire it in
          as the production logo.
        </p>

        <ul className="mt-16 space-y-12">
          {logoOptions.map((opt) => {
            const isWordmark = opt.id === '07';
            return (
              <li
                key={opt.id}
                className="rounded-3xl border border-ink/10 overflow-hidden bg-bone"
              >
                {/* Heading row */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 p-8 md:p-10">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-storm">
                        Option {opt.id}
                      </span>
                      <span className="pill">{opt.tag}</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl tracking-[-0.02em]">
                      {opt.name}
                    </h2>
                    <p className="mt-3 max-w-2xl text-ink/65 text-balance">{opt.description}</p>
                  </div>
                </div>

                {/* Light row */}
                <div className="border-t border-ink/10 bg-bone p-8 md:p-12 grid grid-cols-3 gap-6 items-end">
                  {sizes.map((s) => (
                    <div key={s.label} className="flex flex-col items-center text-center gap-4">
                      {isWordmark ? (
                        <WordmarkLockup size={s.size} variant="ink" />
                      ) : (
                        <LockupLight Mark={opt.Mark} size={s.size} />
                      )}
                      <span className="text-xs font-mono uppercase tracking-[0.14em] text-mist">
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Dark row */}
                <div className="border-t border-ink/10 bg-ink text-bone p-8 md:p-12 grid grid-cols-3 gap-6 items-end">
                  {sizes.map((s) => (
                    <div key={s.label} className="flex flex-col items-center text-center gap-4">
                      {isWordmark ? (
                        <WordmarkLockup size={s.size} variant="bone" />
                      ) : (
                        <LockupDark Mark={opt.Mark} size={s.size} />
                      )}
                      <span className="text-xs font-mono uppercase tracking-[0.14em] text-bone/50">
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-20 rounded-3xl border border-storm/30 bg-storm/5 p-8 md:p-10">
          <div className="eyebrow text-storm mb-3">How to pick</div>
          <p className="text-lg text-ink/80 max-w-3xl text-balance">
            Open this page on the device the brand will actually be seen on —
            phone, laptop, both. Check each option at all three sizes. The
            best logo is the one that still reads at the smallest size while
            still feeling considered at the largest. Once you pick, say{' '}
            <span className="font-mono">“go with 0X”</span> and I’ll wire it
            in across nav, footer, and favicon.
          </p>
        </div>
      </div>
    </div>
  );
}

function LockupLight({ Mark, size }: { Mark: (p: any) => JSX.Element; size: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <Mark size={size} variant="ink" />
      <span
        className="font-display leading-none tracking-[-0.02em] text-ink"
        style={{ fontSize: `${Math.round(size * 0.55)}px` }}
      >
        Stormborne
      </span>
    </div>
  );
}

function LockupDark({ Mark, size }: { Mark: (p: any) => JSX.Element; size: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <Mark size={size} variant="bone" />
      <span
        className="font-display leading-none tracking-[-0.02em] text-bone"
        style={{ fontSize: `${Math.round(size * 0.55)}px` }}
      >
        Stormborne
      </span>
    </div>
  );
}
