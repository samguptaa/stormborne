import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { ContactCTA } from '@/components/ContactCTA';

const insightSlugs = [
  'ai-agents-without-theatre',
  'the-rebuild-or-restore-question',
  'pricing-as-positioning',
  'after-the-launch-tuesday',
  'design-systems-for-small-teams',
  'measuring-what-matters'
];

export async function generateStaticParams() {
  return insightSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export const metadata: Metadata = {
  title: 'Insight',
  description: 'A field note from the Stormborne studio.'
};

export default function InsightPlaceholder({ params }: { params: { slug: string } }) {
  const title = params.slug.replace(/-/g, ' ');
  return (
    <>
      <PageHeader
        eyebrow="Field note"
        title={
          <>
            <span className="capitalize">{title}</span>
          </>
        }
        intro="This essay is on the way. We publish four longer-form notes a year — drop your email below and we’ll send it the moment it lands."
      />
      <section className="py-16">
        <div className="container-page">
          <Link href="/insights" className="btn-ghost">← Back to all insights</Link>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
