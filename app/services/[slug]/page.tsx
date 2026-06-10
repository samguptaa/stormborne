import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services } from '@/lib/content';
import { PageHeader } from '@/components/PageHeader';
import { ContactCTA } from '@/components/ContactCTA';
import { Reveal } from '@/components/Reveal';

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.blurb
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) return notFound();

  const pairs = s.pairs
    .map((slug) => services.find((p) => p.slug === slug))
    .filter(Boolean) as typeof services;

  return (
    <>
      <PageHeader
        eyebrow={`Service · ${s.number}`}
        title={
          <>
            {s.title}.<br />
            <span className="italic text-storm">{s.tagline}</span>
          </>
        }
        intro={s.blurb}
        actions={
          <>
            <Link href="/contact" className="btn-primary text-base">
              Start a project →
            </Link>
            <Link href="/services" className="btn-ghost text-base">
              All services
            </Link>
          </>
        }
      />

      <section className="py-16 md:py-24 border-t border-ink/10">
        <div className="container-page grid gap-16 md:grid-cols-2">
          <Reveal>
            <div className="eyebrow mb-5">Outcomes you can defend</div>
            <ul className="space-y-5">
              {s.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-4 text-lg text-ink/85">
                  <span
                    className="mt-2 inline-block h-2 w-2 rounded-full"
                    style={{ background: s.imageHue }}
                  />
                  <span className="text-balance">{o}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="eyebrow mb-5">What you get</div>
            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              {s.deliverables.map((d, i) => (
                <li
                  key={d}
                  className="py-4 flex items-baseline gap-4 text-ink/85"
                >
                  <span className="font-mono text-xs text-mist w-8">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-cream">
        <div className="container-page grid gap-10 md:grid-cols-[1fr_1.6fr] items-end">
          <div>
            <div className="eyebrow mb-4">Often paired with</div>
            <h2 className="font-display text-display-md text-balance">
              The disciplines that
              <br />
              <span className="italic text-storm">make this one land.</span>
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {pairs.map((p) => (
              <Link
                key={p.slug}
                href={`/services/${p.slug}`}
                className="group block rounded-2xl border border-ink/10 bg-bone p-6 hover:bg-ink hover:text-bone transition-colors duration-500"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-mist group-hover:text-bolt transition-colors">
                    {p.number}
                  </span>
                  <span className="text-sm group-hover:text-bolt transition-colors">→</span>
                </div>
                <div className="mt-6 font-display text-2xl tracking-[-0.02em]">{p.title}</div>
                <div className="mt-1 text-sm text-mist group-hover:text-bone/70 transition-colors">
                  {p.tagline}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
