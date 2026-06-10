import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { ContactForm } from '@/components/ContactForm';
import { FAQ } from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Tell us about your project. We reply within one business day with a 30-minute scoping call invite if it looks like a fit.'
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Start a project"
        title={
          <>
            Let’s talk about{' '}
            <span className="italic text-storm">your storm.</span>
          </>
        }
        intro="Send a short note about what you’re trying to do. We’ll get back within a business day — usually the same afternoon — with a few questions and, if it looks like a fit, a calendar invite."
      />

      <section className="py-12 md:py-20">
        <div className="container-page grid gap-16 lg:grid-cols-[1.6fr_1fr]">
          <ContactForm />

          <aside className="lg:sticky lg:top-32 self-start space-y-6">
            <SideCard
              eyebrow="Direct lines"
              title="Skip the form"
              items={[
                { label: 'Email', value: 'hello@stormborne.studio', href: 'mailto:hello@stormborne.studio' },
                { label: 'Phone', value: '+44 161 555 0142', href: 'tel:+441615550142' },
                { label: 'Book a call', value: 'cal.com/stormborne', href: 'https://cal.com/stormborne' }
              ]}
            />
            <SideCard
              eyebrow="Studio"
              title="Where we work"
              items={[
                { label: 'Hub', value: '4th Floor, Anchor House, Manchester M1 1JE' },
                { label: 'Hours', value: 'Mon–Thu · 09:00–18:00 GMT' },
                { label: 'Fridays', value: 'Reading & deep work — async only' }
              ]}
            />
            <SideCard
              eyebrow="Right now"
              title="Availability"
              items={[
                { label: 'Q3 2026', value: '4 project slots remaining' },
                { label: 'Q4 2026', value: 'Booking · 6 slots open' },
                { label: 'Retainers', value: 'Capacity for 2 ongoing' }
              ]}
            />
          </aside>
        </div>
      </section>

      <FAQ />
    </>
  );
}

function SideCard({
  eyebrow,
  title,
  items
}: {
  eyebrow: string;
  title: string;
  items: { label: string; value: string; href?: string }[];
}) {
  return (
    <div className="rounded-3xl border border-ink/10 bg-cream p-7">
      <div className="eyebrow mb-2">{eyebrow}</div>
      <div className="font-display text-2xl tracking-[-0.02em]">{title}</div>
      <ul className="mt-5 space-y-3">
        {items.map((it) => (
          <li key={it.label} className="flex items-baseline justify-between gap-4 text-sm">
            <span className="text-mist">{it.label}</span>
            {it.href ? (
              <a href={it.href} className="text-ink hover:text-storm link-anim">
                {it.value}
              </a>
            ) : (
              <span className="text-ink">{it.value}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
