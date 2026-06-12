import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Stormborne Studio Ltd collects, uses, stores, and protects personal data, and the rights you have under UK GDPR and the Data Protection Act 2018.'
};

const LAST_UPDATED = '12 June 2026';

const sections: { id: string; heading: string; body: React.ReactNode }[] = [
  {
    id: 'who-we-are',
    heading: '1. Who we are',
    body: (
      <>
        <p>
          This privacy policy applies to <strong>Stormborne Studio Ltd</strong>
          {' '}("Stormborne", "we", "us", "our"), a company registered in England
          and Wales (company number 14829301) with its registered office at
          10 York Rd, London SE1 7ND, United Kingdom.
        </p>
        <p>
          Stormborne is the data controller for the personal data described in
          this policy. For any privacy-related queries, contact us at{' '}
          <a href="mailto:privacy@stormborne.org" className="link-anim text-ink hover:text-storm">
            privacy@stormborne.org
          </a>
          .
        </p>
      </>
    )
  },
  {
    id: 'what-we-collect',
    heading: '2. What personal data we collect',
    body: (
      <>
        <p>We collect the following categories of personal data:</p>
        <ul>
          <li>
            <strong>Contact details you give us</strong> — name, email address,
            company, telephone number, and any other information you choose to
            include when you complete a form on this site, email us, or speak
            with us during a project.
          </li>
          <li>
            <strong>Project information</strong> — content, files, credentials,
            access tokens, and other materials you share with us in order for
            us to deliver work for you under a signed Statement of Work.
          </li>
          <li>
            <strong>Technical data</strong> — IP address, approximate location
            (country level), device type, browser, referrer, and pages viewed.
            This is collected via privacy-respecting analytics that do not set
            cookies or fingerprint individual visitors.
          </li>
          <li>
            <strong>Communications</strong> — emails, call notes, and any
            correspondence you exchange with us. We retain these for the
            purposes of providing our services and for our own records.
          </li>
        </ul>
      </>
    )
  },
  {
    id: 'how-we-use',
    heading: '3. How and why we use your data',
    body: (
      <>
        <p>We use your personal data to:</p>
        <ul>
          <li>Reply to enquiries you send us via the contact form, email, or phone.</li>
          <li>
            Provide services under a Statement of Work — including design,
            development, AI implementation, and ongoing support.
          </li>
          <li>Send transactional communications (project updates, invoices, scheduling, security notices).</li>
          <li>Send marketing communications, but only where you have explicitly opted in.</li>
          <li>Comply with our legal, accounting, and regulatory obligations.</li>
          <li>Improve our website, services, and operations.</li>
          <li>Detect, prevent, and respond to security incidents.</li>
        </ul>
      </>
    )
  },
  {
    id: 'lawful-bases',
    heading: '4. Lawful bases for processing',
    body: (
      <>
        <p>
          Under the UK GDPR and the Data Protection Act 2018, we rely on the
          following lawful bases:
        </p>
        <ul>
          <li>
            <strong>Contract</strong> — to deliver services you have engaged us
            for and to take steps at your request before entering into a
            contract (e.g. scoping calls and proposals).
          </li>
          <li>
            <strong>Legitimate interests</strong> — to respond to enquiries,
            run and protect our business, communicate about ongoing engagements,
            and improve our services. We balance this against your rights and
            freedoms and only rely on it where appropriate.
          </li>
          <li>
            <strong>Consent</strong> — for any marketing communications and any
            optional analytics or features that require it. You may withdraw
            consent at any time.
          </li>
          <li>
            <strong>Legal obligation</strong> — to comply with tax, accounting,
            and other statutory duties.
          </li>
        </ul>
      </>
    )
  },
  {
    id: 'cookies',
    heading: '5. Cookies and tracking',
    body: (
      <>
        <p>
          This website does not set tracking cookies. We use Cloudflare Web
          Analytics, which is cookieless and does not fingerprint visitors. No
          third-party advertising or behavioural tracking pixels are present on
          the site.
        </p>
        <p>
          Some pages may embed media (e.g. video) from third parties. Those
          services may set their own cookies if you interact with them; their
          privacy policies apply in that case.
        </p>
      </>
    )
  },
  {
    id: 'sharing',
    heading: '6. Who we share your data with',
    body: (
      <>
        <p>
          We do not sell your personal data. We share it only with trusted
          third-party processors that help us run the studio and deliver
          projects, under written data-processing agreements. Our current
          sub-processors include:
        </p>
        <ul>
          <li><strong>Cloudflare</strong> — hosting, edge computing, DNS, and analytics.</li>
          <li><strong>Resend</strong> — transactional email delivery for the contact form.</li>
          <li><strong>Fastmail</strong> — business email.</li>
          <li><strong>Notion</strong> — internal documentation and project notes.</li>
          <li><strong>Linear</strong> — project tracking.</li>
          <li><strong>Stripe</strong> and <strong>Xero</strong> — invoicing and accounting.</li>
          <li><strong>HubSpot</strong> — CRM (only for clients with active engagements).</li>
        </ul>
        <p>
          We can provide a full, up-to-date sub-processor list on request. We
          may also share your data with law-enforcement or regulators where
          required by law, court order, or to protect our legal rights.
        </p>
      </>
    )
  },
  {
    id: 'international-transfers',
    heading: '7. International transfers',
    body: (
      <>
        <p>
          Some of our sub-processors are based outside the UK and EEA — for
          example in the United States. Where we transfer your personal data
          internationally, we rely on appropriate safeguards under the UK GDPR,
          including:
        </p>
        <ul>
          <li>UK adequacy regulations where they apply (e.g. EU, EEA, UK Extension to the EU–US Data Privacy Framework where the recipient is certified);</li>
          <li>The International Data Transfer Agreement (IDTA) or Addendum to the EU Standard Contractual Clauses where adequacy does not apply.</li>
        </ul>
        <p>You may request a copy of the safeguards in place for a specific transfer.</p>
      </>
    )
  },
  {
    id: 'retention',
    heading: '8. How long we keep your data',
    body: (
      <>
        <p>We keep personal data for as long as we need it for the purposes set out above:</p>
        <ul>
          <li><strong>Contact-form submissions</strong> — 24 months from your last contact, unless we are still in conversation or engaged.</li>
          <li><strong>Project records</strong> — 6 years after the end of the engagement, in line with UK accounting and statutory record-keeping rules.</li>
          <li><strong>Financial records</strong> — at least 6 years, as required by HMRC.</li>
          <li><strong>Marketing data</strong> — until you unsubscribe or otherwise withdraw consent.</li>
          <li><strong>Analytics data</strong> — aggregated and retained for up to 13 months; not tied to individuals.</li>
        </ul>
      </>
    )
  },
  {
    id: 'your-rights',
    heading: '9. Your rights',
    body: (
      <>
        <p>Under UK GDPR, you have the following rights in relation to your personal data:</p>
        <ul>
          <li><strong>Right of access</strong> — to obtain a copy of the personal data we hold about you.</li>
          <li><strong>Right to rectification</strong> — to have inaccurate or incomplete data corrected.</li>
          <li><strong>Right to erasure</strong> ("right to be forgotten") — to have your data deleted in certain circumstances.</li>
          <li><strong>Right to restrict processing</strong> — to limit how we use your data in certain circumstances.</li>
          <li><strong>Right to data portability</strong> — to receive your data in a structured, machine-readable format.</li>
          <li><strong>Right to object</strong> — to processing based on legitimate interests or for direct marketing.</li>
          <li><strong>Right to withdraw consent</strong> — at any time, where consent is the basis for processing.</li>
          <li>
            <strong>Right to complain to the ICO</strong> — the Information
            Commissioner's Office is the UK supervisory authority for data
            protection. You can reach them at <a href="https://ico.org.uk" className="link-anim text-ink hover:text-storm">ico.org.uk</a> or 0303 123 1113.
          </li>
        </ul>
        <p>
          To exercise any of these rights, email{' '}
          <a href="mailto:privacy@stormborne.org" className="link-anim text-ink hover:text-storm">
            privacy@stormborne.org
          </a>
          . We will respond within one month and there is no charge in normal
          circumstances. To unsubscribe from marketing emails you can also use
          our <Link href="/unsubscribe" className="link-anim text-ink hover:text-storm">unsubscribe page</Link> or
          the link at the bottom of any marketing email.
        </p>
      </>
    )
  },
  {
    id: 'security',
    heading: '10. Security',
    body: (
      <>
        <p>
          We take the security of your data seriously and apply
          ISO 27001-aligned organisational and technical measures, including:
        </p>
        <ul>
          <li>Encryption in transit (HTTPS / TLS) and at rest where supported by our providers.</li>
          <li>Principle-of-least-privilege access controls and audit logs.</li>
          <li>Mutual NDAs with sub-processors and with team members.</li>
          <li>Regular security reviews, dependency scanning, and incident response procedures.</li>
        </ul>
        <p>
          No system is perfectly secure. If we ever discover a personal-data
          breach that risks your rights and freedoms, we will notify the ICO
          within 72 hours where required and let you know directly without
          undue delay.
        </p>
      </>
    )
  },
  {
    id: 'children',
    heading: '11. Children',
    body: (
      <p>
        Our services are not directed at children under the age of 13. We do
        not knowingly collect personal data from children. If you believe a
        child has provided personal data to us, please contact us and we will
        delete it.
      </p>
    )
  },
  {
    id: 'changes',
    heading: '12. Changes to this policy',
    body: (
      <p>
        We may update this policy from time to time to reflect changes in our
        practices, services, legal requirements, or to improve clarity. The
        date at the top of this page shows when it was last updated. Material
        changes will be communicated by a notice on the site or by email where
        appropriate.
      </p>
    )
  },
  {
    id: 'contact',
    heading: '13. How to contact us',
    body: (
      <>
        <p>For any privacy-related queries or to exercise your rights:</p>
        <ul>
          <li>
            <strong>Email:</strong>{' '}
            <a href="mailto:privacy@stormborne.org" className="link-anim text-ink hover:text-storm">
              privacy@stormborne.org
            </a>
          </li>
          <li>
            <strong>Post:</strong> Stormborne Studio Ltd, 10 York Rd, London
            SE1 7ND, United Kingdom
          </li>
        </ul>
      </>
    )
  }
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal · Privacy"
        title={
          <>
            Privacy <span className="italic text-storm">policy.</span>
          </>
        }
        intro="How we collect, use, store, and protect personal data — and the rights you have under UK GDPR and the Data Protection Act 2018. Plain English where possible, precise where it has to be."
      />

      <section className="py-16 md:py-24">
        <div className="container-page grid gap-16 lg:grid-cols-[1fr_2.4fr] items-start">
          {/* Table of contents */}
          <aside className="lg:sticky lg:top-32">
            <div className="eyebrow mb-4">Contents</div>
            <ol className="space-y-2 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-ink/70 hover:text-storm link-anim"
                  >
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
            <div className="mt-10 text-xs font-mono uppercase tracking-[0.18em] text-mist">
              Last updated · {LAST_UPDATED}
            </div>
          </aside>

          {/* Sections */}
          <div className="space-y-14 prose-policy">
            {sections.map((s) => (
              <article key={s.id} id={s.id} className="scroll-mt-32">
                <h2 className="font-display text-2xl md:text-3xl tracking-[-0.02em] mb-4">
                  {s.heading}
                </h2>
                <div className="space-y-4 text-ink/80 text-lg leading-relaxed text-balance">
                  {s.body}
                </div>
              </article>
            ))}

            <div className="mt-16 rounded-3xl border border-ink/10 bg-cream p-8 md:p-10">
              <div className="eyebrow mb-3">Questions?</div>
              <p className="text-ink/80 text-lg text-balance">
                If anything in this policy is unclear or you'd like more detail
                about a specific item, email us at{' '}
                <a
                  href="mailto:privacy@stormborne.org"
                  className="link-anim text-ink hover:text-storm"
                >
                  privacy@stormborne.org
                </a>{' '}
                and we'll get back to you within a business day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lightweight prose styling — keeps lists and links readable without a full Tailwind typography plugin install */}
      <style>{`
        .prose-policy ul { list-style: disc; padding-left: 1.25rem; }
        .prose-policy ul ul { list-style: circle; padding-left: 1.25rem; margin-top: 0.5rem; }
        .prose-policy ul li { margin: 0.5rem 0; }
        .prose-policy p + p { margin-top: 0.75rem; }
        .prose-policy a { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
      `}</style>
    </>
  );
}
