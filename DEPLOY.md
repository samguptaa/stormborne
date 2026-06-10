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
real-time requests once traffic starts. **Functions** will be empty — this is
a fully static site.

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

## 7 · After launch — things to wire up

The build is fully functional but a few things still point at placeholders:

- **Contact form** ([components/ContactForm.tsx](components/ContactForm.tsx))
  currently `preventDefault()`s and flips to a success state. Wire it to a
  real backend before you launch. Cheapest options:
  - **Cloudflare Pages Functions** (`functions/contact.ts`) → forward to email.
  - **Formspark / Web3Forms / Formspree** — paste a single endpoint URL.
  - **Resend** API call from a Pages Function — best long-term.
- **Newsletter form** ([components/NewsletterForm.tsx](components/NewsletterForm.tsx))
  same story — point at Buttondown, ConvertKit, or Resend Audiences.
- **Cover images** — currently Unsplash placeholders. Swap for your own
  imagery in [`lib/content.ts`](lib/content.ts).
- **Analytics** — Cloudflare Web Analytics is free and cookieless. Pages
  project → **Settings** → toggle it on.
- **Real metadata domain** — already set to `https://stormborne.studio` in
  [`app/layout.tsx`](app/layout.tsx) and [`app/sitemap.ts`](app/sitemap.ts).
  Change those to `https://stormborne.org` before launch.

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

That's the whole deploy. Push, point DNS, walk away.
