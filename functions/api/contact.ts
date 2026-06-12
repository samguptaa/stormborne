/**
 * POST /api/contact
 *
 * Cloudflare Pages Function that receives submissions from <ContactForm />
 * and forwards them to hello@stormborne.org via Resend.
 *
 * Env vars (Cloudflare → Pages → stormborne → Settings → Environment
 * variables → Production):
 *
 *   RESEND_API_KEY   — API key from resend.com (required)
 *   CONTACT_TO       — destination address (optional; defaults to
 *                      hello@stormborne.org)
 *   CONTACT_FROM     — sender ("Name <addr@domain>"; optional; defaults to
 *                      "Stormborne <hello@stormborne.org>"). The sender
 *                      domain must be verified in Resend.
 *
 * Reply-To is set to the prospect's email so hitting Reply lands straight
 * in their inbox.
 */

interface Env {
  RESEND_API_KEY: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
}

interface Payload {
  name?: string;
  email?: string;
  company?: string;
  interests?: string[];
  budget?: string;
  message?: string;
  /** Honeypot — must be empty for real submissions. */
  website?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' }
  });
}

function escape(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const onRequestPost = async ({
  request,
  env
}: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  if (!env.RESEND_API_KEY) {
    return json(
      { error: 'Contact form is not configured. Email hello@stormborne.org directly.' },
      500
    );
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return json({ error: 'Invalid request body.' }, 400);
  }

  // Honeypot — bots fill every input. Real users won't see it.
  if (body.website && body.website.trim()) {
    // Pretend success so the bot doesn't retry.
    return json({ ok: true });
  }

  const name = (body.name ?? '').trim();
  const email = (body.email ?? '').trim();
  const company = (body.company ?? '').trim();
  const message = (body.message ?? '').trim();
  const budget = (body.budget ?? '').trim();
  const interests = Array.isArray(body.interests)
    ? body.interests.filter((s): s is string => typeof s === 'string').slice(0, 20)
    : [];

  if (name.length < 2) return json({ error: 'Please tell us your name.' }, 400);
  if (!EMAIL_RE.test(email)) return json({ error: 'That email looks off — give it another go?' }, 400);
  if (message.length < 3) return json({ error: 'Add a few words about what you’re building.' }, 400);

  if (name.length > 200 || email.length > 320 || company.length > 200 || message.length > 5000) {
    return json({ error: 'One of those fields is suspiciously long.' }, 400);
  }

  const to = env.CONTACT_TO || 'hello@stormborne.org';
  const from = env.CONTACT_FROM || 'Stormborne <hello@stormborne.org>';

  const country = ((request as Request & { cf?: { country?: string } }).cf?.country) || '';

  const html = `
<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:560px;margin:0 auto;color:#0B0D10;">
  <h2 style="font-weight:600;font-size:20px;margin:0 0 24px 0;">New enquiry from ${escape(name)}</h2>
  <table style="width:100%;border-collapse:collapse;font-size:14px;">
    <tr><td style="padding:8px 0;color:#6B6F76;width:130px;vertical-align:top;">Name</td><td style="padding:8px 0;">${escape(name)}</td></tr>
    <tr><td style="padding:8px 0;color:#6B6F76;vertical-align:top;">Email</td><td style="padding:8px 0;"><a href="mailto:${escape(email)}" style="color:#5B5BFF;">${escape(email)}</a></td></tr>
    ${company ? `<tr><td style="padding:8px 0;color:#6B6F76;vertical-align:top;">Company</td><td style="padding:8px 0;">${escape(company)}</td></tr>` : ''}
    ${interests.length ? `<tr><td style="padding:8px 0;color:#6B6F76;vertical-align:top;">Interested in</td><td style="padding:8px 0;">${interests.map((i) => escape(i)).join(', ')}</td></tr>` : ''}
    ${budget ? `<tr><td style="padding:8px 0;color:#6B6F76;vertical-align:top;">Budget</td><td style="padding:8px 0;">${escape(budget)}</td></tr>` : ''}
  </table>
  <hr style="border:none;border-top:1px solid #E5E5E5;margin:24px 0;" />
  <div style="font-size:14px;line-height:1.6;white-space:pre-wrap;">${escape(message)}</div>
  <hr style="border:none;border-top:1px solid #E5E5E5;margin:24px 0;" />
  <p style="font-size:12px;color:#6B6F76;margin:0;">
    Sent via the stormborne.org contact form${country ? ` · ${escape(country)}` : ''}. Hit Reply to respond directly.
  </p>
</div>`.trim();

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    company && `Company: ${company}`,
    interests.length && `Interested in: ${interests.join(', ')}`,
    budget && `Budget: ${budget}`,
    '',
    message,
    '',
    `— Sent via stormborne.org${country ? ` · ${country}` : ''}`
  ]
    .filter(Boolean)
    .join('\n');

  const resendRes = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `New enquiry — ${name}${company ? ` (${company})` : ''}`,
      html,
      text
    })
  });

  if (!resendRes.ok) {
    const errText = await resendRes.text().catch(() => '');
    console.error('Resend error', resendRes.status, errText);
    return json(
      { error: 'We couldn’t send your message. Please email hello@stormborne.org directly.' },
      502
    );
  }

  return json({ ok: true });
};

// Reject anything other than POST with a clear 405.
export const onRequest = async ({ request }: { request: Request }): Promise<Response> => {
  if (request.method === 'POST') {
    // Should never reach here — onRequestPost handles POST.
    return json({ error: 'Method handled elsewhere.' }, 500);
  }
  return new Response('Method not allowed', {
    status: 405,
    headers: { allow: 'POST' }
  });
};
