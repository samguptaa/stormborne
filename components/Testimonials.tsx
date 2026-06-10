'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '@/lib/content';

export function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % testimonials.length), 6800);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[i];

  return (
    <section className="relative py-24 md:py-36">
      <div className="container-page max-w-5xl">
        <div className="eyebrow mb-6">What clients say</div>
        <div className="relative min-h-[260px] md:min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.2, 0.6, 0.2, 1] }}
              className="font-display text-2xl md:text-4xl leading-[1.15] tracking-[-0.02em] text-balance"
            >
              <span className="text-storm">“</span>
              {t.quote}
              <span className="text-storm">”</span>
              <footer className="mt-8 flex items-center gap-4">
                <span className="h-10 w-10 rounded-full bg-ink text-bone grid place-items-center font-mono text-xs">
                  {t.author.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </span>
                <div>
                  <div className="text-base font-sans text-ink">{t.author}</div>
                  <div className="text-sm text-mist">{t.role}</div>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Show testimonial ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-1 transition-all duration-500 rounded-full ${
                idx === i ? 'w-10 bg-ink' : 'w-4 bg-ink/15 hover:bg-ink/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
