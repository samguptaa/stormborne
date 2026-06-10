'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';
import { cn } from '@/lib/utils';

const links = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/process', label: 'Process' },
  { href: '/about', label: 'About' },
  { href: '/insights', label: 'Insights' }
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled ? 'py-2' : 'py-4'
        )}
      >
        <div className="container-page">
          <div
            className={cn(
              'flex items-center justify-between rounded-full px-4 py-2 transition-all duration-500',
              scrolled
                ? 'glass shadow-[0_8px_30px_rgba(11,13,16,0.06)]'
                : 'bg-transparent'
            )}
          >
            <Link href="/" className="flex items-center pl-2 magnetic" aria-label="Stormborne home">
              <Logo />
            </Link>
            <nav className="hidden md:flex items-center gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="rounded-full px-4 py-2 text-sm text-ink/80 hover:bg-ink hover:text-bone transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <Link href="/contact" className="hidden md:inline-flex btn-primary">
                Start a project
                <span aria-hidden>→</span>
              </Link>
              <button
                aria-label="Toggle menu"
                onClick={() => setOpen((v) => !v)}
                className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15"
              >
                <div className="relative h-3 w-5">
                  <span
                    className={cn(
                      'absolute left-0 right-0 h-[1.5px] bg-ink transition-transform duration-300',
                      open ? 'top-1/2 rotate-45' : 'top-0'
                    )}
                  />
                  <span
                    className={cn(
                      'absolute left-0 right-0 h-[1.5px] bg-ink transition-transform duration-300',
                      open ? 'top-1/2 -rotate-45' : 'bottom-0'
                    )}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-ink text-bone md:hidden"
          >
            <div className="flex h-full flex-col pt-24 px-6">
              <nav className="flex flex-col gap-2 text-display-md font-display">
                {links.map((l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block py-2 hover:text-bolt transition-colors"
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto mb-12 flex flex-col gap-4">
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="btn-bolt justify-center text-base"
                >
                  Start a project →
                </Link>
                <div className="text-xs font-mono uppercase tracking-[0.18em] text-bone/60">
                  hello@stormborne.studio · +44 161 555 0142
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
