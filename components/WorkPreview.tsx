'use client';

import Link from 'next/link';
import Image from 'next/image';
import { caseStudies } from '@/lib/content';
import { motion } from 'framer-motion';

export function WorkPreview() {
  const featured = caseStudies.slice(0, 4);
  return (
    <section className="relative py-24 md:py-36">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="eyebrow mb-4">Selected work</div>
            <h2 className="font-display text-display-lg max-w-[14ch]">
              We measure
              <br />
              <span className="italic text-storm">what we make.</span>
            </h2>
          </div>
          <Link href="/work" className="btn-ghost self-start md:self-end">
            All case studies →
          </Link>
        </div>

        <div className="grid gap-6 md:gap-10 md:grid-cols-2">
          {featured.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.2, 0.6, 0.2, 1] }}
              className={i % 3 === 0 ? 'md:mt-16' : ''}
            >
              <Link href={`/work/${c.slug}`} className="group block">
                <div
                  className="relative aspect-[5/4] overflow-hidden rounded-3xl"
                  style={{ background: c.accent }}
                >
                  <Image
                    src={c.cover}
                    alt={`${c.client} — ${c.tagline}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover opacity-90 group-hover:scale-[1.04] transition-transform duration-[1200ms] ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8 text-bone">
                    <div className="flex justify-between items-start">
                      <span className="pill bg-bone/15 border-bone/20 text-bone/85">{c.sector}</span>
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-bone/70">
                        {c.year}
                      </span>
                    </div>
                    <div>
                      <div className="font-display text-3xl md:text-4xl tracking-[-0.02em]">
                        {c.client}
                      </div>
                      <div className="mt-2 max-w-md text-bone/85 text-balance">{c.tagline}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                  {c.metrics.slice(0, 3).map((m) => (
                    <div key={m.label} className="flex items-baseline gap-2">
                      <span className="font-display text-xl">{m.value}</span>
                      <span className="text-mist">{m.label}</span>
                    </div>
                  ))}
                  <span className="ml-auto text-ink/60 group-hover:text-storm transition-colors">
                    Read case →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
