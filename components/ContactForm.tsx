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

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function ContactForm() {
  const [picked, setPicked] = useState<string[]>(['Web Design', 'AI Automation']);
  const [budget, setBudget] = useState('£25–60k');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const togglePicked = (s: string) =>
    setPicked((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company,
          message,
          interests: picked,
          budget,
          website // honeypot
        })
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus('error');
        setErrorMsg(
          (data && typeof data === 'object' && 'error' in data && typeof (data as { error: unknown }).error === 'string'
            ? (data as { error: string }).error
            : 'Something went wrong. Please email hello@stormborne.org directly.')
        );
        return;
      }

      setStatus('sent');
    } catch {
      setStatus('error');
      setErrorMsg(
        'We couldn’t reach the server. Please check your connection or email hello@stormborne.org directly.'
      );
    }
  };

  const sending = status === 'sending';

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status !== 'sent' ? (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="space-y-10"
            noValidate
          >
            <Field label="What should we call you?" htmlFor="name">
              <input
                id="name"
                name="name"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={sending}
                className="w-full bg-transparent border-b border-ink/20 focus:border-ink py-3 text-2xl md:text-3xl font-display outline-none transition-colors disabled:opacity-60"
                placeholder="First and last name"
              />
            </Field>

            <div className="grid gap-10 md:grid-cols-2">
              <Field label="Where can we reach you?" htmlFor="email">
                <input
                  id="email"
                  name="email"
                  required
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={sending}
                  className="w-full bg-transparent border-b border-ink/20 focus:border-ink py-3 text-2xl md:text-3xl font-display outline-none transition-colors disabled:opacity-60"
                  placeholder="you@company.com"
                />
              </Field>
              <Field label="Company (optional)" htmlFor="company">
                <input
                  id="company"
                  name="company"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  disabled={sending}
                  className="w-full bg-transparent border-b border-ink/20 focus:border-ink py-3 text-2xl md:text-3xl font-display outline-none transition-colors disabled:opacity-60"
                  placeholder="Where you work"
                />
              </Field>
            </div>

            {/* Honeypot — hidden from real users, irresistible to bots */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '-10000px',
                top: 'auto',
                width: '1px',
                height: '1px',
                overflow: 'hidden'
              }}
            >
              <label htmlFor="website">Your website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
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
                      disabled={sending}
                      className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 disabled:opacity-60 ${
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
                    disabled={sending}
                    className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 disabled:opacity-60 ${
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
                name="message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={sending}
                rows={5}
                className="w-full bg-transparent border-b border-ink/20 focus:border-ink py-3 text-xl md:text-2xl font-display outline-none transition-colors resize-none disabled:opacity-60"
                placeholder="What you’re building, what’s slowing you down, what good would look like."
              />
            </Field>

            <AnimatePresence>
              {status === 'error' && errorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="rounded-2xl border border-red-300 bg-red-50 px-5 py-4 text-sm text-red-900"
                  role="alert"
                >
                  {errorMsg}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
              <p className="text-sm text-mist max-w-md">
                We reply within one business day. No newsletters, no follow-up
                drip campaigns — just a human reading what you sent.
              </p>
              <button
                type="submit"
                disabled={sending}
                className="btn-primary text-base disabled:opacity-70 disabled:cursor-wait"
              >
                {sending ? (
                  <>
                    <Spinner />
                    Sending…
                  </>
                ) : (
                  <>
                    Send it across <span aria-hidden>→</span>
                  </>
                )}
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
            <div className="text-5xl mb-6" aria-hidden>
              ⚡
            </div>
            <h3 className="font-display text-display-md tracking-[-0.03em]">
              Got it, {name?.split(' ')[0] || 'thanks'}.
            </h3>
            <p className="mt-4 text-ink/70 text-lg max-w-xl mx-auto text-balance">
              A real person will read your note today or first thing tomorrow. If it
              looks like a fit, we’ll send a 30-minute calendar invite — and if it
              isn’t, we’ll tell you who to talk to instead.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children
}: {
  label: string;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="eyebrow block mb-4">
        {label}
      </label>
      {children}
    </div>
  );
}

function Spinner() {
  return (
    <svg
      className="animate-spin h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path
        d="M22 12a10 10 0 0 1-10 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
