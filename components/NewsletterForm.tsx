'use client';

import { useState } from 'react';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (email) setDone(true);
      }}
      className="flex items-center border-b border-ink/20 focus-within:border-ink"
    >
      {done ? (
        <span className="py-3 text-lg text-storm">
          Subscribed — see you in three months. ⚡
        </span>
      ) : (
        <>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@somewhere.com"
            className="flex-1 bg-transparent py-3 text-lg outline-none"
          />
          <button className="btn-primary text-sm" type="submit">
            Subscribe →
          </button>
        </>
      )}
    </form>
  );
}
