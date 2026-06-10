'use client';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export function PageHeader({
  eyebrow,
  title,
  intro,
  actions
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="relative pt-32 md:pt-44 pb-16 md:pb-24 noise overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-50 mask-fade-b pointer-events-none" />
      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="pill mb-6"
        >
          {eyebrow}
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.2, 0.6, 0.2, 1] }}
          className="font-display text-display-lg max-w-[20ch]"
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-8 max-w-2xl text-lg md:text-xl text-ink/70 text-balance"
          >
            {intro}
          </motion.p>
        )}
        {actions && <div className="mt-10 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </section>
  );
}
