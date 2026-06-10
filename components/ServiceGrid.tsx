'use client';

import Link from 'next/link';
import { services } from '@/lib/content';
import { motion } from 'framer-motion';
import { useState } from 'react';

export function ServiceGrid() {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <section id="services" className="relative py-24 md:py-36">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="eyebrow mb-4">What we do</div>
            <h2 className="font-display text-display-lg max-w-[18ch]">
              Twelve disciplines.
              <br />
              <span className="italic text-storm">One studio.</span>
            </h2>
          </div>
          <p className="max-w-md text-ink/70 text-lg">
            Design, engineering, AI, and the operational plumbing that turns all of
            them into real business outcomes. Most engagements bundle three or four
            of the disciplines below — each line tells you exactly what it changes.
          </p>
        </div>

        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {services.map((s) => {
            const active = hover === s.slug;
            return (
              <li
                key={s.slug}
                onMouseEnter={() => setHover(s.slug)}
                onMouseLeave={() => setHover(null)}
                className="relative"
              >
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid grid-cols-[60px_1fr_auto] md:grid-cols-[88px_1.2fr_2fr_auto] items-center gap-4 md:gap-8 py-7 md:py-9"
                >
                  <div className="font-mono text-xs text-mist">{s.number}</div>

                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ scale: active ? 1.08 : 1 }}
                      className="font-display text-2xl md:text-4xl tracking-[-0.02em]"
                    >
                      {s.title}
                    </motion.div>
                  </div>

                  <div className="hidden md:block text-ink/65 text-balance">
                    {s.blurb}
                  </div>

                  <div className="justify-self-end flex items-center gap-3">
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: active ? 1 : 0, x: active ? 0 : -8 }}
                      className="hidden md:inline text-sm text-storm"
                    >
                      {s.tagline}
                    </motion.span>
                    <span
                      className="h-10 w-10 rounded-full border border-ink/15 grid place-items-center transition-colors group-hover:bg-ink group-hover:text-bone"
                      aria-hidden
                    >
                      →
                    </span>
                  </div>
                </Link>

                {/* Animated colour bar */}
                <motion.div
                  className="absolute left-0 right-0 bottom-0 h-px origin-left"
                  style={{ background: s.imageHue }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: active ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: [0.2, 0.6, 0.2, 1] }}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
