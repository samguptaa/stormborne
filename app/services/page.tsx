import type { Metadata } from 'next';
import Link from 'next/link';
import { services } from '@/lib/content';
import { PageHeader } from '@/components/PageHeader';
import { ContactCTA } from '@/components/ContactCTA';
import { ProcessSection } from '@/components/ProcessSection';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Ten disciplines, one studio. Web design, web development, AI automation, AI agents, brand identity, e-commerce, SEO, paid media, content strategy, and conversion optimisation.'
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={
          <>
            Twelve disciplines.<br />
            <span className="italic text-storm">One studio.</span>
          </>
        }
        intro="Pick one, pick four. Most engagements bundle a website rebuild with the AI voice agent that finally answers the phone, or a bespoke platform with the data pipelines that make it tell the truth. We scope to outcomes, not departments — and every service below leads with the business it changes."
      />

      <section className="py-12 md:py-20">
        <div className="container-page">
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 md:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug} className="bg-bone group relative hover:bg-ink transition-colors duration-500">
                <Link href={`/services/${s.slug}`} className="block p-8 md:p-10 h-full">
                  <div className="flex items-start justify-between mb-8">
                    <span
                      className="font-mono text-xs text-mist group-hover:text-bolt transition-colors"
                    >
                      {s.number}
                    </span>
                    <span
                      className="h-9 w-9 rounded-full border border-ink/15 grid place-items-center text-sm group-hover:bg-bolt group-hover:text-ink group-hover:border-bolt transition-all"
                      aria-hidden
                    >
                      →
                    </span>
                  </div>
                  <h2 className="font-display text-3xl md:text-4xl tracking-[-0.02em] group-hover:text-bone transition-colors">
                    {s.title}
                  </h2>
                  <p className="mt-2 text-storm italic group-hover:text-bolt transition-colors">
                    {s.tagline}
                  </p>
                  <p className="mt-6 text-ink/70 group-hover:text-bone/75 transition-colors text-balance">
                    {s.blurb}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {s.outcomes.slice(0, 2).map((o) => (
                      <span
                        key={o}
                        className="text-xs font-mono uppercase tracking-[0.14em] text-mist group-hover:text-bone/60 transition-colors"
                      >
                        · {o}
                      </span>
                    ))}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSection />
      <ContactCTA />
    </>
  );
}
