# Deploying Stormborne

A one-page guide to getting **stormborne.org** live on Cloudflare Pages with
GitHub Actions running every push.

The site is configured as a **fully static export** (`output: 'export'` in
[`next.config.mjs`](next.config.mjs)) — no Node server, no edge functions,
no surprises. The pipeline builds it into `./out` and Wrangler uploads that
folder to Cloudflare Pages.

```
GitHub  ──push──►  Actions  ──build──►  out/  ──wrangler──►  Cloudflare Pages  ──DNS──►  stormborne.org
```

---

## 1 · One-time Cloudflare setup (5 minutes)

### a) Create the account

If you don't already have a Cloudflare account: <https://dash.cloudflare.com/sign-up>.
Free plan is enough for everything below.

### b) Create the Pages project

You can either create it manually now, **or** let the first GitHub Actions
run create it for you. To create it manually:

1. Dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**
2. Project name: **`stormborne`** (must match `--project-name` in the workflow)
3. Production branch: **`main`**
4. Skip the initial upload — we'll let the workflow handle deploys.

### c) Get your account ID

Dashboard sidebar → bottom-left → **"Copy account ID"**. Looks like
`a3b9c01d2e3f4a5b6c7d8e9f0a1b2c3d`. Save it for step 3.

### d) Create an API token

1. Dashboard → click your avatar → **My Profile** → **API Tokens**
2. **Create Token** → use the **"Edit Cloudflare Workers"** template *or*
   create a custom token with these permissions:
   - **Account → Cloudflare Pages → Edit**
   - **User → User Details → Read**
   - **Account → Account Settings → Read**
3. Restrict it to your account only. Save the token — you only see it once.

---

## 2 · Wire up GitHub secrets

In your GitHub repo:

**Settings → Secrets and variables → Actions → New repository secret**

Add these two:

| Name                     | Value                                |
| ------------------------ | ------------------------------------ |
| `CLOUDFLARE_API_TOKEN`   | The token from step 1d.              |
| `CLOUDFLARE_ACCOUNT_ID`  | The ID from step 1c.                 |

That's all the workflow needs.

---

## 3 · Push the code

You're handling the repo yourself, but in case the commands are useful:

```bash
cd /Users/samakshgrupta/Downloads/stormborne

# Initialise & make the first commit
git init -b main
git add .
git commit -m "Initial Stormborne site"

# Replace with your own repo URL
git remote add origin git@github.com:<you>/stormborne.git
git push -u origin main
```

The first push triggers
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Watch it
under the repo's **Actions** tab. A successful run takes ~90 seconds and
ends with a deploy log line like:

```
✨ Deployment complete! Take a peek at https://stormborne.pages.dev
```

Every subsequent push to `main` redeploys production. Every PR gets a unique
preview URL posted as a PR comment.

---

## 4 · Point stormborne.org at it

### Option A — use Cloudflare DNS (recommended, ~5 minutes)

This is the smoothest path. Cloudflare handles apex (`stormborne.org`)
records automatically, the cert is free, and DNS propagation is near-instant.

1. Buy `stormborne.org` from any registrar (Cloudflare Registrar is at-cost
   and very cheap; Porkbun and Namecheap are also fine).
2. In Cloudflare dashboard → **Websites** → **Add a site** → enter
   `stormborne.org` → Free plan.
3. Cloudflare scans and shows the nameservers to use (typically something
   like `aron.ns.cloudflare.com` and `cleo.ns.cloudflare.com`).
4. At your registrar, change the domain's nameservers to the two Cloudflare
   gave you. Propagation takes anywhere from 5 minutes to a few hours.
5. Once the site shows **Active** in Cloudflare:
   - Workers & Pages → **stormborne** → **Custom domains** → **Set up a custom domain**
   - Enter **`stormborne.org`** and **`www.stormborne.org`** (do both).
   - Cloudflare auto-creates the CNAME records and provisions a TLS cert.
6. (Optional but recommended) Add a redirect rule from `www.stormborne.org`
   → `stormborne.org` under **Rules** → **Redirect Rules**.

### Option B — keep your existing DNS provider

1. In Workers & Pages → **stormborne** → **Custom domains** → **Set up a
   custom domain**, add `stormborne.org`. Cloudflare gives you a CNAME target
   like `stormborne.pages.dev`.
2. At your DNS provider, create:
   - `www` → CNAME → `stormborne.pages.dev`
   - `@` (root) → CNAME → `stormborne.pages.dev` (only works if your provider
     supports ANAME / ALIAS / flattened CNAME for apex — Cloudflare,
     DNSimple, EasyDNS do; many cheap registrars don't)
3. If apex CNAME isn't supported, you'll need to either move DNS to
   Cloudflare (Option A) or use a redirect from apex to `www`.

The cert provisions within a couple of minutes once DNS resolves. **HTTPS works
automatically — don't buy a certificate.**

---

## 5 · Verify

After the first deploy + DNS:

```bash
# Should return 200 and HTML
curl -sI https://stormborne.org | head -3

# Should be valid HTTPS
curl -sI https://stormborne.org | grep -i strict-transport
```

In the Cloudflare dashboard, **Analytics** under your Pages project shows
real-time requests once traffic starts. **Functions** will show one entry —
`/api/contact`, the contact-form handler (see section 7).

---

## 6 · Day-to-day workflow

| Action                                | What happens                                          |
| ------------------------------------- | ----------------------------------------------------- |
| Push to `main`                        | Workflow runs → production deploy to `stormborne.org` |
| Open a PR                             | Workflow runs → preview URL commented on the PR       |
| Run "Deploy to Cloudflare Pages" manually | **Actions** tab → "Run workflow" — useful for re-deploying without a code change |
| `npm run build` locally               | Produces `./out` you can drag to Cloudflare to test   |

Rollbacks: **Workers & Pages → stormborne → Deployments → "Promote to
production"** on any prior build. Zero downtime.

---

## 7 · Wire the contact form (Resend)

The contact form at [`/contact`](https://stormborne.org/contact) is wired to
a Cloudflare Pages Function at
[`functions/api/contact.ts`](functions/api/contact.ts). It validates the
payload (with a honeypot for basic bot defence) and forwards each submission
to **hello@stormborne.org** via Resend, with `Reply-To` set to the
prospect's email so hitting Reply lands straight in their inbox.

You need to set up Resend once. ~10 minutes including DNS propagation.

### a) Create a Resend account

Sign up at <https://resend.com>. Free up to 3,000 emails/month and 100/day —
plenty for an agency contact form.

### b) Verify `stormborne.org` as a sender domain

Resend → **Domains** → **Add Domain** → enter `stormborne.org`. They'll show
three DNS records to add (SPF, DKIM, MX for return-path). Since DNS for
`stormborne.org` is on Cloudflare:

1. Cloudflare dashboard → **Websites** → `stormborne.org` → **DNS** → **Records**
2. Click **Add record** for each of the three rows Resend showed.
3. **Important:** for each record, set the **Proxy status** to **DNS only**
   (grey cloud, not orange) — Cloudflare's proxy breaks email DNS verification.
4. Back in Resend, click **Verify DNS Records**. Usually verifies within a
   minute; can take up to a few hours.

Status goes from `Pending` → `Verified` when DNS resolves correctly.

### c) Create an API key

Resend → **API Keys** → **Create API Key**. Name: `stormborne-pages`.
Permission: **Sending access** only (not Full Access). Domain: restrict to
`stormborne.org`. Copy the key — you only see it once.

### d) Add the key as a Cloudflare environment variable

Cloudflare dashboard → **Workers & Pages** → **stormborne** → **Settings** →
**Environment variables**.

Under **Production**, click **Add variable**:

| Variable name      | Value                            | Type      |
| ------------------ | -------------------------------- | --------- |
| `RESEND_API_KEY`   | the key from step c              | **Secret** |

Optional overrides (set them only if you want different defaults):

| Variable name      | Default                                          |
| ------------------ | ------------------------------------------------ |
| `CONTACT_TO`       | `hello@stormborne.org`                           |
| `CONTACT_FROM`     | `Stormborne <hello@stormborne.org>`              |

Click **Save**. Optionally also add the same variables under **Preview** so
the form works on PR preview deploys too.

### e) Trigger a new deploy

Environment variables only apply to new deployments. Either push a commit or
go to **GitHub → Actions →** latest run **→ Re-run all jobs**. Once the
deploy lands, submit a test message through the form. It should arrive at
`hello@stormborne.org` within a few seconds, formatted with name, email,
company, interests, budget, and the message.

---

## 8 · After launch — remaining placeholders

The site is functional. Before you start pointing prospects at it, the
following bits are still placeholders worth swapping:

- **Newsletter form** ([components/NewsletterForm.tsx](components/NewsletterForm.tsx))
  is still cosmetic — wire it to Buttondown, ConvertKit, or a second Pages
  Function (`functions/api/newsletter.ts`) following the same pattern as the
  contact form.
- **Case-study cover images** — currently Unsplash stock photos. Swap for
  your own imagery in [`lib/content.ts`](lib/content.ts).
- **Cloudflare Web Analytics** — free and cookieless. Pages project →
  **Settings** → **Web Analytics** → toggle it on. No banner needed since
  no cookies are set.
- **Insights** — six placeholder essay slugs that all render the same
  "essay on the way" page. Either write one or two real essays or remove the
  Insights link from the nav until you do.
- **Q3 / FY26 copy** — the "Booking projects · Q3 2026" pill in the nav and
  the "Slots remaining · 4 · for Q3 2026" tile on the contact page age over
  time. Treat these as quarterly updates.

### Testing the form locally

`next dev` won't run Pages Functions — they only run on Cloudflare's
infrastructure. To test the contact form locally with the real function:

```bash
npm run build
npx wrangler pages dev out --compatibility-date=2024-12-01
```

Wrangler boots the static export and the function together on
`http://localhost:8788`. You'll need `RESEND_API_KEY` in your local
environment too (`export RESEND_API_KEY=...` before the wrangler command).

---

## Troubleshooting

| Symptom                                                                 | Fix                                                                                                |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `Error: Authentication error: 10000`                                    | API token is missing or scoped wrong. Re-check step 1d permissions.                                |
| `Error: project stormborne not found`                                   | Project name mismatch. Either rename the Cloudflare project or change `--project-name` in the workflow. |
| Workflow runs but PR comment doesn't appear                             | The `deployment-url` output only fires for successful preview deploys. Check the deploy step logs.   |
| Custom domain stuck on "Verifying"                                      | DNS hasn't propagated. Wait, or re-check the CNAME / nameservers.                                  |
| Images return 404 in production                                         | `next/image` with `unoptimized: true` serves files as-is. Make sure the source URL is reachable.   |
| 308 redirect loop on apex                                               | A leftover A record at your old DNS provider. Remove it.                                           |
| `Next.js requires Node >= 18.17`                                        | Set Node to 22 in CI ([`.nvmrc`](.nvmrc) and the workflow already do this).                        |
| Contact form shows "Contact form is not configured"                     | `RESEND_API_KEY` env var is missing in Cloudflare Pages → Settings → Environment variables. Add it and redeploy (section 7d).                   |
| Contact form shows "We couldn't send your message"                      | Resend rejected the request — usually because the sender domain isn't verified yet (section 7b) or the API key was revoked. Check the Function logs in Cloudflare → Workers & Pages → stormborne → Functions. |
| Resend domain stuck on `Pending`                                        | Make sure the three DNS records you added in Cloudflare are set to **DNS only** (grey cloud) — the orange proxy breaks email DNS verification.   |
| Form submits but no email arrives                                       | Check Resend → **Emails** → most recent — if it shows `delivered`, look in your spam folder. If it shows `bounced`, the destination address rejects mail from your verified sender. |

That's the whole deploy. Push, point DNS, walk away.
