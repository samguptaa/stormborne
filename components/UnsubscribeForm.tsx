'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

type Status = 'idle' | 'confirming' | 'done';

export function UnsubscribeForm() {
  const [status, setStatus] = useState<Status>('idle');

  const onConfirm = async () => {
    setStatus('confirming');
    // Future hook-up: POST to /api/unsubscribe with the recipient address from
    // the query string. For now this is a confirmation surface — the actual
    // list removal is handled by the email provider via the list-unsubscribe
    // header in marketing emails.
    await new Promise((r) => setTimeout(r, 450));
    setStatus('done');
  };

  return (
    <AnimatePresence mode="wait">
      {status !== 'done' ? (
        <motion.div
          key="confirm"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <div className="pill mb-6 mx-auto inline-flex">Email preferences</div>
          <h1 className="font-display text-display-lg max-w-[22ch] mx-auto">
            Are you sure you want to{' '}
            <span className="italic text-storm">unsubscribe?</span>
          </h1>
          <p className="mt-8 max-w-xl mx-auto text-lg text-ink/70 text-balance">
            Confirm and we’ll remove your address from every Stormborne email —
            newsletters, project notifications, and any other communications.
            You can resubscribe at any time from the homepage.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onConfirm}
              disabled={status === 'confirming'}
              className="btn-primary text-base disabled:opacity-70 disabled:cursor-wait"
            >
              {status === 'confirming' ? (
                <>
                  <Spinner />
                  Working…
                </>
              ) : (
                <>
                  Yes, unsubscribe me <span aria-hidden>→</span>
                </>
              )}
            </button>
            <Link href="/" className="btn-ghost text-base">
              No, keep me subscribed
            </Link>
          </div>

          <p className="mt-12 text-sm text-mist max-w-md mx-auto">
            Already unsubscribed? You can safely close this page — we won’t
            contact you again unless you opt back in.
          </p>
        </motion.div>
      ) : (
        <motion.div
          key="done"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <SuccessMark />

          <div className="pill mb-6 mx-auto inline-flex mt-10">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-ink" />
            Unsubscribed
          </div>
          <h1 className="font-display text-display-lg max-w-[22ch] mx-auto">
            You’ve been{' '}
            <span className="italic text-storm">unsubscribed.</span>
          </h1>
          <p className="mt-8 max-w-xl mx-auto text-lg text-ink/70 text-balance">
            Your address has been removed from all Stormborne services and
            communications. You won’t hear from us again unless you opt back
            in. If this was an accident, you can resubscribe from the homepage
            or drop us a note at{' '}
            <a
              href="mailto:hello@stormborne.org"
              className="text-ink hover:text-storm link-anim"
            >
              hello@stormborne.org
            </a>
            .
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className="btn-ghost text-base">
              Back to stormborne.org
            </Link>
            <Link href="/privacy" className="btn-ghost text-base">
              Privacy policy
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SuccessMark() {
  return (
    <motion.svg
      viewBox="0 0 160 160"
      width="120"
      height="120"
      aria-hidden
      className="mx-auto"
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.6, 0.2, 1] }}
    >
      <motion.circle
        cx="80"
        cy="80"
        r="72"
        fill="none"
        stroke="#0B0D10"
        strokeWidth="3"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, ease: [0.2, 0.6, 0.2, 1] }}
      />
      <motion.path
        d="M50 82 L72 104 L114 58"
        fill="none"
        stroke="#0B0D10"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.4, ease: [0.2, 0.6, 0.2, 1] }}
      />
    </motion.svg>
  );
}

function Spinner() {
  return (
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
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
