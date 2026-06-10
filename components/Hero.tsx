'use client';

import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';

export function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 14, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 60, damping: 14, mass: 0.4 });

  const rotate = useTransform(sx, [-1, 1], [-6, 6]);
  const lift = useTransform(sy, [-1, 1], [12, -12]);

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      mx.set((e.clientX - cx) / (r.width / 2));
      my.set((e.clientY - cy) / (r.height / 2));
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [mx, my]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-32 md:pt-40 pb-20 md:pb-32 noise">
      <div className="absolute inset-0 grid-lines opacity-60 mask-fade-b pointer-events-none" />

      {/* Lightning glyph */}
      <motion.div
        style={{ rotate, y: lift }}
        className="absolute right-[-2vw] top-12 hidden lg:block pointer-events-none"
        aria-hidden
      >
        <svg viewBox="0 0 220 280" width="280" height="360">
          <defs>
            <linearGradient id="bolt-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E8FF52" />
              <stop offset="100%" stopColor="#5B5BFF" />
            </linearGradient>
          </defs>
          <path
            d="M120 6 L20 158 H80 L62 274 L200 110 H132 L150 6 Z"
            fill="url(#bolt-grad)"
            stroke="#0B0D10"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="pill mb-6"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-bolt animate-pulse-bolt" />
          Booking projects for Q3 — 4 slots left
        </motion.div>

        <h1 className="font-display text-display-xl leading-[0.9] tracking-[-0.04em] max-w-[14ch]">
          <SplitLine delay={0.1}>Websites</SplitLine>{' '}
          <SplitLine delay={0.18}>and AI</SplitLine>
          <br />
          <SplitLine delay={0.26}>
            <span className="italic font-display text-storm">that compound</span>
          </SplitLine>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          className="mt-8 max-w-xl text-lg md:text-xl text-ink/70 text-balance"
        >
          Stormborne is a web design and AI automation studio for ambitious teams. We
          ship the rare combination of taste, speed, and engineering rigour — and we
          stay until it pays off.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.52 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Link href="/contact" className="btn-primary text-base">
            Start a project <span aria-hidden>→</span>
          </Link>
          <Link href="/work" className="btn-ghost text-base">
            See the work
          </Link>
          <div className="flex items-center gap-3 pl-2 text-sm text-ink/60">
            <div className="flex -space-x-2">
              {['#5B5BFF', '#E8FF52', '#FF7849', '#0B0D10'].map((c, i) => (
                <span
                  key={i}
                  className="h-7 w-7 rounded-full ring-2 ring-bone"
                  style={{ background: c }}
                />
              ))}
            </div>
            <div>
              <div className="text-ink/90 font-medium">4.9 / 5 · 112 reviews</div>
              <div className="text-xs text-mist">Google, Clutch &amp; The Drum</div>
            </div>
          </div>
        </motion.div>

        {/* Hero stat band */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10"
        >
          {[
            { v: '120+', l: 'Sites & systems shipped' },
            { v: '£42M', l: 'Revenue moved through our builds' },
            { v: '62%', l: 'Avg. tier-1 deflection from AI agents' },
            { v: '4.9 / 5', l: 'Client rating across 112 reviews' }
          ].map((s) => (
            <div
              key={s.l}
              className="bg-bone px-6 py-7 md:px-8 md:py-10 hover:bg-ink hover:text-bolt transition-colors duration-500 group"
            >
              <div className="font-display text-display-md tracking-[-0.03em]">{s.v}</div>
              <div className="mt-2 text-sm text-mist group-hover:text-bone/70 transition-colors">
                {s.l}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SplitLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.span
      className="inline-block"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.6, 0.2, 1] }}
    >
      {children}
    </motion.span>
  );
}
