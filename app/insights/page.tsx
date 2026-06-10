import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { ContactCTA } from '@/components/ContactCTA';
import { NewsletterForm } from '@/components/NewsletterForm';

export const metadata: Metadata = {
  title: 'Insights',
  description: 'Field notes from Stormborne — short reads on AI, design, and shipping things that work.'
};

const insights = [
  {
    slug: 'ai-agents-without-theatre',
    eyebrow: 'AI Practice · 8 min read',
    title: 'AI agents without the theatre.',
    excerpt:
      'A practical look at what it takes to ship an agent your operations team will actually use, with the evals, guardrails, and observability that keep it honest in production.'
  },
  {
    slug: 'the-rebuild-or-restore-question',
    eyebrow: 'Strategy · 6 min read',
    title: 'Rebuild or restore?',
    excerpt:
      'A short framework for deciding whether your site needs a careful refresh or a ground-up rewrite — and the warning signs that you’ll regret the wrong call.'
  },
  {
    slug: 'pricing-as-positioning',
    eyebrow: 'Studio Notes · 4 min read',
    title: 'Pricing is positioning.',
    excerpt:
      'Why we publish ranges, send fixed quotes, and never put a project plan behind a discovery-call wall.'
  },
  {
    slug: 'after-the-launch-tuesday',
    eyebrow: 'Process · 7 min read',
    title: 'After the launch Tuesday.',
    excerpt:
      'The first two weeks after a launch are where most agencies disappear. We treat them like the start of the project, not the end.'
  },
  {
    slug: 'design-systems-for-small-teams',
    eyebrow: 'Design · 9 min read',
    title: 'Design systems for teams of three.',
    excerpt:
      'You don’t need a 200-component library to move quickly. Here’s the leanest system we’ve seen pay off, and the parts you can comfortably skip.'
  },
  {
    slug: 'measuring-what-matters',
    eyebrow: 'CRO · 5 min read',
    title: 'Pick the one number.',
    excerpt:
      'Every project we ship has a single agreed metric. The discipline of choosing it — and resisting the others — is half the work.'
  }
];

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title={
          <>
            Field notes
            <br />
            <span className="italic text-storm">from the storm.</span>
          </>
        }
        intro="Short, opinionated essays from across the studio. No SEO bait, no listicles — just the stuff we wish someone had told us before we learned it the hard way."
      />

      <section className="py-12 md:py-20">
        <div className="container-page">
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {insights.map((p) => (
              <li key={p.slug}>
                <Link href={`/insights/${p.slug}`} className="group grid grid-cols-1 md:grid-cols-[180px_1fr_auto] gap-4 md:gap-12 items-baseline py-8 md:py-10">
                  <div className="font-mono text-xs uppercase tracking-[0.18em] text-mist">
                    {p.eyebrow}
                  </div>
                  <div>
                    <h2 className="font-display text-2xl md:text-4xl tracking-[-0.02em] group-hover:text-storm transition-colors">
                      {p.title}
                    </h2>
                    <p className="mt-2 text-ink/65 max-w-3xl text-balance">{p.excerpt}</p>
                  </div>
                  <span className="text-ink/40 group-hover:text-storm transition-colors">Read →</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-16 rounded-3xl border border-ink/10 bg-cream p-8 md:p-12 grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
            <div>
              <div className="eyebrow mb-3">Quarterly dispatch</div>
              <h3 className="font-display text-display-md tracking-[-0.03em]">
                Four notes a year.{' '}
                <span className="italic text-storm">No more.</span>
              </h3>
              <p className="mt-3 text-ink/70 max-w-md">
                A long-form letter every quarter on what we’ve learned, what we’ve killed,
                and what we’re shipping next. That’s the deal.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
