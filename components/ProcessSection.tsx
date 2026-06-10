'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    n: '01',
    title: 'Listen',
    body: 'A 30-minute call. We ask the questions a future-us will wish they had answers to.',
    deliverable: 'Scoping note · fixed quote'
  },
  {
    n: '02',
    title: 'Map',
    body: 'A week of discovery: customers, competitors, codebase, content. We agree the metric that matters.',
    deliverable: 'Strategy doc · success metric'
  },
  {
    n: '03',
    title: 'Make',
    body: 'Design and engineering in tight loops, demoed weekly. No surprises on launch day.',
    deliverable: 'Weekly demos · staged builds'
  },
  {
    n: '04',
    title: 'Land',
    body: 'Launch is a Tuesday, not a leap of faith. We monitor, instrument, and tune in the open.',
    deliverable: 'Launch plan · day-one telemetry'
  },
  {
    n: '05',
    title: 'Sharpen',
    body: 'An optional retainer for ongoing CRO, AI tuning, and growth. You own the code either way.',
    deliverable: 'Monthly report · roadmap'
  }
];

export function ProcessSection() {
  return (
    <section className="surface-ink relative overflow-hidden py-24 md:py-36">
      <div className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, rgba(91,91,255,0.25), transparent 50%), radial-gradient(circle at 80% 10%, rgba(232,255,82,0.12), transparent 45%)'
        }}
      />
      <div className="container-page relative">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr] items-end mb-16">
          <div>
            <div className="eyebrow text-bone/50 mb-4">How we work</div>
            <h2 className="font-display text-display-lg text-bone">
              A process that
              <br />
              <span className="italic text-bolt">earns trust early.</span>
            </h2>
          </div>
          <p className="text-bone/65 text-lg max-w-xl">
            Every project follows the same five movements. The shape stays the same — the
            depth flexes with scope. You will always know what we are doing this week, why,
            and what we will show you next.
          </p>
        </div>

        <ol className="grid gap-px bg-bone/10 rounded-3xl overflow-hidden md:grid-cols-5">
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="bg-ink p-6 md:p-7 flex flex-col gap-5 min-h-[260px] hover:bg-storm/15 transition-colors"
            >
              <div className="font-mono text-xs text-bolt">{s.n}</div>
              <div className="font-display text-2xl text-bone">{s.title}</div>
              <p className="text-bone/70 text-sm text-balance flex-1">{s.body}</p>
              <div className="text-xs font-mono uppercase tracking-[0.14em] text-bone/40 border-t border-bone/10 pt-3">
                {s.deliverable}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
