import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { caseStudies } from '@/lib/content';
import { PageHeader } from '@/components/PageHeader';
import { ContactCTA } from '@/components/ContactCTA';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Selected case studies from Stormborne — rebuilds, brand systems, AI agents, and the metrics that moved.'
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work"
        title={
          <>
            Selected work.<br />
            <span className="italic text-storm">Receipts included.</span>
          </>
        }
        intro="Every project below has a measurable lift attached. No vanity metrics, no rendered concepts that never shipped. If you’d like the full deck on any of these — or to meet the team behind one — say the word."
      />

      <section className="py-12 md:py-20">
        <div className="container-page grid gap-10 md:grid-cols-2">
          {caseStudies.map((c, i) => (
            <Link
              key={c.slug}
              href={`/work/${c.slug}`}
              className={`group block ${i % 3 === 1 ? 'md:mt-16' : ''}`}
            >
              <div
                className="relative aspect-[5/4] overflow-hidden rounded-3xl"
                style={{ background: c.accent }}
              >
                <Image
                  src={c.cover}
                  alt={`${c.client} — ${c.tagline}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-90 group-hover:scale-[1.04] transition-transform duration-[1200ms] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8 text-bone">
                  <div className="flex justify-between items-start">
                    <span className="pill bg-bone/15 border-bone/20 text-bone/85">{c.sector}</span>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-bone/70">
                      {c.year}
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-3xl md:text-4xl tracking-[-0.02em]">
                      {c.client}
                    </div>
                    <div className="mt-2 max-w-md text-bone/85 text-balance">{c.tagline}</div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                {c.metrics.slice(0, 3).map((m) => (
                  <div key={m.label} className="flex items-baseline gap-2">
                    <span className="font-display text-xl">{m.value}</span>
                    <span className="text-mist">{m.label}</span>
                  </div>
                ))}
                <span className="ml-auto text-ink/60 group-hover:text-storm transition-colors">
                  Read case →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
