'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

type Goal = 'launch' | 'rebuild' | 'automate' | 'grow';
type Stage = 'idea' | 'live' | 'scale';

const goals: { id: Goal; label: string; hint: string }[] = [
  { id: 'launch', label: 'Launch something new', hint: 'A brand, a site, a product' },
  { id: 'rebuild', label: 'Rebuild what is dragging', hint: 'Site, brand, or both' },
  { id: 'automate', label: 'Automate the busywork', hint: 'AI agents and workflows' },
  { id: 'grow', label: 'Grow what already works', hint: 'CRO, paid, retention' }
];

const stages: { id: Stage; label: string }[] = [
  { id: 'idea', label: 'Pre-launch / early stage' },
  { id: 'live', label: 'Live and growing' },
  { id: 'scale', label: 'Established / scaling' }
];

function estimate(goal: Goal | null, stage: Stage | null, budget: number) {
  if (!goal || !stage) return null;

  const base = {
    launch: { weeks: '6–10 wks', team: 'Lead designer · 1 engineer · strategist' },
    rebuild: { weeks: '8–12 wks', team: 'Design lead · 2 engineers · CRO partner' },
    automate: { weeks: '4–10 wks', team: 'Engineer · AI lead · ops liaison' },
    grow: { weeks: 'Rolling sprints', team: 'CRO lead · designer · paid partner' }
  }[goal];

  const fit =
    budget < 12
      ? 'Tight but workable — we’d scope to one outcome we can guarantee.'
      : budget < 35
      ? 'A strong fit. Most of our best work lives in this range.'
      : 'Plenty of room to do this properly, including AI and ongoing CRO.';

  const recommendedServices = {
    launch: ['Brand Identity', 'Web Design', 'Website Development'],
    rebuild: ['Web Design', 'Website Development', 'SEO & Conversion'],
    automate: ['AI Workflow Automation', 'AI Chatbot Assistant', 'AI Voice Agent'],
    grow: ['CRM Integration', 'Data Pipelines', 'SEO & Conversion']
  }[goal];

  return { ...base, fit, recommendedServices };
}

export function ProjectEstimator() {
  const [goal, setGoal] = useState<Goal | null>(null);
  const [stage, setStage] = useState<Stage | null>(null);
  const [budget, setBudget] = useState(20);

  const result = useMemo(() => estimate(goal, stage, budget), [goal, stage, budget]);

  return (
    <section className="relative py-24 md:py-36 surface-ink overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 20%, rgba(232,255,82,0.10), transparent 50%), radial-gradient(circle at 10% 80%, rgba(91,91,255,0.20), transparent 55%)'
        }}
      />
      <div className="container-page relative">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] items-end mb-14">
          <div>
            <div className="eyebrow text-bone/50 mb-4">Find your fit · 60 seconds</div>
            <h2 className="font-display text-display-lg text-bone">
              Project
              <br />
              <span className="italic text-bolt">calculator.</span>
            </h2>
          </div>
          <p className="text-bone/65 text-lg max-w-xl">
            Tell us where you are and what you’re trying to do. We’ll give you a
            realistic shape for the work — team, timeline, and where your budget
            actually goes. No form to fill in, no email gate.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          {/* Inputs */}
          <div className="rounded-3xl border border-bone/10 bg-bone/5 p-6 md:p-8 backdrop-blur">
            <Step n="01" label="What are you trying to do?">
              <div className="grid grid-cols-2 gap-2">
                {goals.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setGoal(g.id)}
                    className={`text-left rounded-2xl border p-4 transition-all duration-300 ${
                      goal === g.id
                        ? 'border-bolt bg-bolt/10 text-bone'
                        : 'border-bone/10 hover:border-bone/30 text-bone/80'
                    }`}
                  >
                    <div className="text-sm font-medium">{g.label}</div>
                    <div className="text-xs text-bone/55 mt-1">{g.hint}</div>
                  </button>
                ))}
              </div>
            </Step>

            <Step n="02" label="Where are you in the journey?">
              <div className="flex flex-wrap gap-2">
                {stages.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStage(s.id)}
                    className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
                      stage === s.id
                        ? 'border-bolt bg-bolt text-ink'
                        : 'border-bone/15 hover:border-bone/40 text-bone/80'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </Step>

            <Step n="03" label="Ballpark budget (£k)">
              <div className="flex items-baseline justify-between mb-3">
                <div className="font-display text-3xl text-bone">£{budget}k</div>
                <div className="text-xs font-mono uppercase tracking-[0.18em] text-bone/45">
                  {budget < 12 ? 'Lean' : budget < 35 ? 'Sweet spot' : budget < 60 ? 'Comprehensive' : 'Programme'}
                </div>
              </div>
              <input
                type="range"
                min={5}
                max={80}
                step={1}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full accent-bolt cursor-pointer"
                aria-label="Budget"
              />
              <div className="mt-2 flex justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-bone/40">
                <span>£5k</span>
                <span>£40k</span>
                <span>£80k+</span>
              </div>
            </Step>
          </div>

          {/* Result */}
          <motion.div
            layout
            className="rounded-3xl border border-bone/10 bg-ink p-6 md:p-8 relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-storm/30 blur-3xl pointer-events-none" />
            <div className="eyebrow text-bone/50 mb-6">Your shape</div>

            {!result ? (
              <div className="text-bone/55 text-lg">
                Pick a goal and a stage to see a tailored plan — team, timeline,
                services, and how we’d spend your budget.
              </div>
            ) : (
              <motion.div
                key={`${goal}-${stage}-${budget}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <ResultRow label="Timeline" value={result.weeks} />
                <ResultRow label="Team you’d work with" value={result.team} />
                <div>
                  <div className="eyebrow text-bone/50 mb-3">Recommended services</div>
                  <div className="flex flex-wrap gap-2">
                    {result.recommendedServices.map((s) => (
                      <span key={s} className="pill bg-bone/8 border-bone/20 text-bone/85">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-bolt/30 bg-bolt/8 p-5 text-bolt">
                  {result.fit}
                </div>
                <Link href="/contact" className="btn-bolt w-full justify-center text-base">
                  Book a scoping call →
                </Link>
                <p className="text-xs text-bone/45 text-center">
                  No hard sell. If we’re not the right fit, we’ll tell you who is.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Step({ n, label, children }: { n: string; label: string; children: React.ReactNode }) {
  return (
    <div className="mb-7 last:mb-0">
      <div className="flex items-baseline gap-3 mb-3">
        <span className="font-mono text-xs text-bolt">{n}</span>
        <span className="text-sm font-medium text-bone/85">{label}</span>
      </div>
      {children}
    </div>
  );
}

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 border-b border-bone/10 pb-4">
      <div className="eyebrow text-bone/50">{label}</div>
      <div className="text-bone text-lg">{value}</div>
    </div>
  );
}
