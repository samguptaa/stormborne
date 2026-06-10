import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Principles } from '@/components/Principles';
import { ContactCTA } from '@/components/ContactCTA';
import { Reveal } from '@/components/Reveal';
import { stats } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Stormborne is a UK-based design and engineering studio. Small, senior, and built for the kind of work that compounds.'
};

const team = [
  { name: 'Iona Vance', role: 'Founder · Creative Director', city: 'Manchester' },
  { name: 'Hari Nair', role: 'Head of Engineering', city: 'Lisbon' },
  { name: 'Saoirse Lyle', role: 'Brand Lead', city: 'Edinburgh' },
  { name: 'Eitan Brook', role: 'AI Practice Lead', city: 'Berlin' },
  { name: 'Mira Castel', role: 'CRO & Strategy', city: 'London' },
  { name: 'Theo Maren', role: 'Senior Designer', city: 'Bristol' }
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About the studio"
        title={
          <>
            A small studio for{' '}
            <span className="italic text-storm">large weather.</span>
          </>
        }
        intro="Stormborne started as a Sunday-afternoon project between three friends who had spent too long inside agencies that confused activity with progress. Six years later we are a senior team of designers, engineers, and AI builders that works the way we wished agencies had worked when we were inside them."
      />

      <section className="py-16 md:py-24">
        <div className="container-page grid gap-16 md:grid-cols-2 items-start">
          <Reveal>
            <h2 className="font-display text-display-md tracking-[-0.03em] text-balance">
              The bet behind the name.
            </h2>
            <p className="mt-6 text-lg text-ink/75 text-balance">
              Stormborne is named after the people who do their best work when conditions
              get loud. New competitors. A founder pivot. A platform rewrite three weeks
              before launch. Most of our favourite projects started in a storm. We don’t
              romanticise it — we just plan for it.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-3xl border border-ink/10 bg-cream p-8 md:p-10">
              <div className="eyebrow mb-6">By the numbers</div>
              <div className="grid grid-cols-2 gap-8">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="font-display text-display-md tracking-[-0.03em]">
                      {s.value}
                    </div>
                    <div className="mt-1 text-sm text-mist">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24 surface-ink">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="eyebrow text-bone/50 mb-4">The team</div>
              <h2 className="font-display text-display-lg text-bone">
                Small.
                <br />
                <span className="italic text-bolt">Senior.</span>
              </h2>
            </div>
            <p className="text-bone/65 text-lg max-w-md">
              Eleven of us. No juniors-as-cost-savers, no offshore pyramids. The person
              who pitches your project also ships it.
            </p>
          </div>

          <ul className="grid gap-px overflow-hidden rounded-3xl border border-bone/10 bg-bone/10 md:grid-cols-3">
            {team.map((t, i) => (
              <Reveal key={t.name} as="li" delay={i * 0.04} className="bg-ink p-8 hover:bg-storm/15 transition-colors">
                <div className="aspect-square w-14 rounded-full mb-6"
                  style={{
                    background: `linear-gradient(135deg, ${['#5B5BFF','#E8FF52','#FF7849','#0B0D10','#3A38C7','#FAF7F2'][i % 6]}, #0B0D10)`
                  }}
                />
                <div className="font-display text-2xl text-bone">{t.name}</div>
                <div className="mt-1 text-sm text-bone/65">{t.role}</div>
                <div className="mt-6 text-xs font-mono uppercase tracking-[0.18em] text-bone/40">
                  {t.city}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Principles />

      <section className="py-16 md:py-24">
        <div className="container-page grid gap-12 md:grid-cols-[1fr_1.6fr] items-start">
          <Reveal>
            <div className="eyebrow mb-4">Culture, briefly</div>
            <h2 className="font-display text-display-md text-balance">
              Things we do that
              <br />
              <span className="italic text-storm">we like.</span>
            </h2>
          </Reveal>
          <ul className="space-y-6">
            {[
              {
                t: 'Four-day weeks for the team.',
                b: 'Fridays are for reading, building side projects, and not being on calls.'
              },
              {
                t: 'We pay for the good tools.',
                b: 'Figma seats, Linear, Anthropic, Vercel Pro, decent monitors, a real chair.'
              },
              {
                t: 'A no-pitch policy.',
                b: 'We don’t spec work. If we’re going to think about your problem, you’re paying us to do it properly.'
              },
              {
                t: 'A retro after every project.',
                b: 'What worked, what didn’t, what we’ll do differently next time. Internal and shared with you.'
              }
            ].map((c) => (
              <li key={c.t} className="border-t border-ink/10 pt-6 text-balance">
                <div className="font-display text-xl">{c.t}</div>
                <div className="mt-2 text-ink/70">{c.b}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
