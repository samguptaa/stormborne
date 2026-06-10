import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { caseStudies } from '@/lib/content';
import { ContactCTA } from '@/components/ContactCTA';
import { Reveal } from '@/components/Reveal';

export async function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const c = caseStudies.find((x) => x.slug === params.slug);
  if (!c) return {};
  return {
    title: `${c.client}`,
    description: c.tagline
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const c = caseStudies.find((x) => x.slug === params.slug);
  if (!c) return notFound();

  const next = caseStudies[(caseStudies.findIndex((x) => x.slug === c.slug) + 1) % caseStudies.length];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 md:pt-40 pb-12 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-40 mask-fade-b pointer-events-none" />
        <div className="container-page relative">
          <div className="flex items-center gap-3 mb-6">
            <Link href="/work" className="pill hover:bg-ink hover:text-bone transition-colors">
              ← All work
            </Link>
            <span className="pill">{c.sector}</span>
            <span className="pill">{c.year}</span>
          </div>
          <h1 className="font-display text-display-lg max-w-[20ch]">
            {c.client}.<br />
            <span className="italic text-storm">{c.tagline}</span>
          </h1>
          <div className="mt-8 flex flex-wrap gap-2">
            {c.services.map((s) => (
              <span key={s} className="pill">{s}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-12 md:pb-20">
        <div className="container-page">
          <div
            className="relative aspect-[16/9] overflow-hidden rounded-3xl"
            style={{ background: c.accent }}
          >
            <Image
              src={c.cover}
              alt={c.client}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-95"
            />
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-12 md:py-16">
        <div className="container-page">
          <div className="grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 md:grid-cols-3">
            {c.metrics.map((m) => (
              <div key={m.label} className="bg-bone p-8 md:p-10">
                <div className="font-display text-display-md tracking-[-0.03em]">{m.value}</div>
                <div className="mt-2 text-sm text-mist">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Narrative */}
      <section className="py-16 md:py-24">
        <div className="container-page grid gap-12 md:grid-cols-[1fr_2fr]">
          <Reveal>
            <div className="eyebrow mb-3">The brief</div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="font-display text-2xl md:text-3xl tracking-[-0.02em] text-balance">
              {c.brief}
            </p>
          </Reveal>

          <Reveal>
            <div className="eyebrow mb-3 mt-8 md:mt-16">The approach</div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-8 md:mt-16 text-lg text-ink/80 text-balance leading-relaxed">
              {c.approach}
            </p>
          </Reveal>

          <Reveal>
            <div className="eyebrow mb-3 mt-8 md:mt-16">The outcome</div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-8 md:mt-16 text-lg text-ink/80 text-balance leading-relaxed">
              {c.outcome}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Next */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="container-page">
          <div className="eyebrow mb-4">Next case</div>
          <Link href={`/work/${next.slug}`} className="group block">
            <h3 className="font-display text-display-md tracking-[-0.03em] group-hover:text-storm transition-colors">
              {next.client} →
            </h3>
            <p className="mt-2 text-ink/65">{next.tagline}</p>
          </Link>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
