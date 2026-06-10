'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faqs } from '@/lib/content';

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 md:py-36">
      <div className="container-page grid gap-12 md:grid-cols-[1fr_2fr] items-start">
        <div className="md:sticky md:top-32">
          <div className="eyebrow mb-4">FAQ</div>
          <h2 className="font-display text-display-lg">
            Common
            <br />
            <span className="italic text-storm">questions.</span>
          </h2>
          <p className="mt-6 text-ink/65 text-balance">
            Pricing, timelines, how we work with in-house teams, what stacks we use. If
            we missed yours, drop us a note — we’ll answer within a business day.
          </p>
        </div>

        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={i}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 py-6 md:py-8 text-left"
                >
                  <span className="font-display text-xl md:text-2xl tracking-[-0.01em]">
                    {f.q}
                  </span>
                  <span
                    className={`h-10 w-10 shrink-0 rounded-full border border-ink/20 grid place-items-center transition-all duration-500 ${
                      isOpen ? 'bg-ink text-bone rotate-45' : ''
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.2, 0.6, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 md:pb-8 pr-16 text-ink/70 text-lg text-balance">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
