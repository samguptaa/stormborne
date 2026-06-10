'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const interests = [
  'Web Design', 'Website Development', 'Bespoke Platform',
  'AI Integration', 'AI Chatbot', 'AI Voice Agent', 'AI Automation',
  'CRM Setup', 'Invoice Automation', 'Data Pipelines',
  'Brand Identity', 'SEO & CRO'
];

const budgets = ['< £10k', '£10–25k', '£25–60k', '£60k+', 'Not sure yet'];

export function ContactForm() {
  const [picked, setPicked] = useState<string[]>(['Web Design', 'AI Automation']);
  const [budget, setBudget] = useState('£25–60k');
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');

  const togglePicked = (s: string) =>
    setPicked((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production this posts to /api/contact or a form provider.
    setSubmitted(true);
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="space-y-10"
          >
            <Field label="What should we call you?" htmlFor="name">
              <input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-b border-ink/20 focus:border-ink py-3 text-2xl md:text-3xl font-display outline-none transition-colors"
                placeholder="First and last name"
              />
            </Field>

            <div className="grid gap-10 md:grid-cols-2">
              <Field label="Where can we reach you?" htmlFor="email">
                <input
                  id="email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b border-ink/20 focus:border-ink py-3 text-2xl md:text-3xl font-display outline-none transition-colors"
                  placeholder="you@company.com"
                />
              </Field>
              <Field label="Company (optional)" htmlFor="company">
                <input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full bg-transparent border-b border-ink/20 focus:border-ink py-3 text-2xl md:text-3xl font-display outline-none transition-colors"
                  placeholder="Where you work"
                />
              </Field>
            </div>

            <Field label="What are you interested in?">
              <div className="flex flex-wrap gap-2">
                {interests.map((i) => {
                  const on = picked.includes(i);
                  return (
                    <button
                      type="button"
                      key={i}
                      onClick={() => togglePicked(i)}
                      className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
                        on
                          ? 'border-ink bg-ink text-bone'
                          : 'border-ink/15 hover:border-ink/40'
                      }`}
                    >
                      {i}
                    </button>
                  );
                })}
              </div>
            </Field>

            <Field label="Ballpark budget">
              <div className="flex flex-wrap gap-2">
                {budgets.map((b) => (
                  <button
                    type="button"
                    key={b}
                    onClick={() => setBudget(b)}
                    className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
                      budget === b
                        ? 'border-storm bg-storm text-white'
                        : 'border-ink/15 hover:border-ink/40'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Tell us about it" htmlFor="message">
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                className="w-full bg-transparent border-b border-ink/20 focus:border-ink py-3 text-xl md:text-2xl font-display outline-none transition-colors resize-none"
                placeholder="What you’re building, what’s slowing you down, what good would look like."
              />
            </Field>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
              <p className="text-sm text-mist max-w-md">
                We reply within one business day. No newsletters, no follow-up
                drip campaigns — just a human reading what you sent.
              </p>
              <button type="submit" className="btn-primary text-base">
                Send it across →
              </button>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-ink/10 bg-cream p-10 md:p-16 text-center"
          >
            <div className="text-5xl mb-6">⚡</div>
            <h3 className="font-display text-display-md tracking-[-0.03em]">
              Got it, {name?.split(' ')[0] || 'thanks'}.
            </h3>
            <p className="mt-4 text-ink/70 text-lg max-w-xl mx-auto text-balance">
              A real person will read your note today or first thing tomorrow.
              If it looks like a fit, we’ll send a 30-minute calendar invite — and if it
              isn’t, we’ll tell you who to talk to instead.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="eyebrow block mb-4">
        {label}
      </label>
      {children}
    </div>
  );
}
