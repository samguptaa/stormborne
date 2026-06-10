import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { ProcessSection } from '@/components/ProcessSection';
import { ContactCTA } from '@/components/ContactCTA';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Process',
  description:
    'How Stormborne runs projects — five movements, weekly demos, fixed quotes, and a culture of evidence over opinion.'
};

const cadence = [
  {
    week: 'Week 0',
    title: 'Scoping call',
    body: 'A 30-minute conversation. We confirm fit, agree the metric that matters, and send a fixed quote within two business days.'
  },
  {
    week: 'Week 1',
    title: 'Discovery',
    body: 'Stakeholder interviews, customer calls, codebase walkthrough, analytics read-out. We surface the assumptions that need testing before we touch a pixel.'
  },
  {
    week: 'Weeks 2–3',
    title: 'Design',
    body: 'Concepts, then a single direction we build the system around. You’ll see real screens with real copy, not lorem.'
  },
  {
    week: 'Weeks 3–8',
    title: 'Build',
    body: 'Engineering and AI work runs alongside the last design loop. Staged builds you can prod, weekly demos, no surprises.'
  },
  {
    week: 'Week 8+',
    title: 'Launch & learn',
    body: 'Soft-launch, instrumentation, the first two weeks of CRO. You walk away with code, content, and a system you own.'
  }
];

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        eyebrow="How we work"
        title={
          <>
            A predictable shape{' '}
            <span className="italic text-storm">for unpredictable work.</span>
          </>
        }
        intro="Every Stormborne engagement follows the same five movements. The shape stays the same — the depth flexes with scope. You will always know what we are doing this week, why, and what we will show you next."
      />

      <ProcessSection />

      <section className="py-16 md:py-24">
        <div className="container-page">
          <div className="grid gap-10 md:grid-cols-[1fr_1.6fr] items-end mb-14">
            <Reveal>
              <div className="eyebrow mb-4">Typical cadence</div>
              <h2 className="font-display text-display-lg">
                What the
                <br />
                <span className="italic text-storm">weeks look like.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="text-ink/65 text-lg max-w-xl">
                Most projects ship in 8–10 weeks. This is the rhythm we’ll move at.
                Slower or faster engagements compress or stretch around the same beats.
              </p>
            </Reveal>
          </div>

          <ol className="relative border-l border-ink/15 ml-2 md:ml-4">
            {cadence.map((step, i) => (
              <Reveal key={step.week} delay={i * 0.06} as="li" className="relative pl-8 md:pl-12 pb-12 last:pb-0">
                <span
                  className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full"
                  style={{ background: i === cadence.length - 1 ? '#E8FF52' : '#0B0D10' }}
                />
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-storm">
                  {step.week}
                </div>
                <h3 className="font-display text-3xl md:text-4xl tracking-[-0.02em] mt-2">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-2xl text-ink/70 text-lg text-balance">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-cream">
        <div className="container-page">
          <div className="eyebrow mb-4">Commercials, in plain English</div>
          <h2 className="font-display text-display-md max-w-[20ch] text-balance">
            No hourly rates.{' '}
            <span className="italic text-storm">No hidden line items.</span>
          </h2>

          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 md:grid-cols-3">
            {[
              {
                t: 'Fixed quote',
                b: 'You see one number, agreed before we start. Scope changes get re-quoted, not snuck in.'
              },
              {
                t: '50 / 50 payment',
                b: 'Half on signature, half on launch. No 30 / 30 / 30 / 10 spreadsheets.'
              },
              {
                t: 'You own everything',
                b: 'Code, designs, accounts, content. Retainer or not, the work is yours on day one.'
              }
            ].map((c) => (
              <div key={c.t} className="bg-bone p-8 md:p-10">
                <div className="font-display text-2xl">{c.t}</div>
                <p className="mt-3 text-ink/70 text-balance">{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
