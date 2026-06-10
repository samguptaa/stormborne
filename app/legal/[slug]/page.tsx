import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/PageHeader';

const docs: Record<string, { title: string; intro: string; sections: { h: string; p: string }[] }> = {
  privacy: {
    title: 'Privacy Policy',
    intro:
      'We collect as little as possible, store what we must, and never sell or share what you trust us with. This page explains exactly what that means in practice.',
    sections: [
      { h: 'What we collect', p: 'Contact details you give us via forms or email, basic analytics from the site (Plausible, no cookies), and anything you share with us during a project.' },
      { h: 'Where it lives', p: 'EU-based providers: Fastmail for email, Notion for project docs, Linear for tracking, Vercel for hosting. We can provide a sub-processor list on request.' },
      { h: 'How long we keep it', p: 'Project records for 6 years (UK accounting rules). Contact-form submissions for 24 months unless we’re actively in conversation.' },
      { h: 'Your rights', p: 'You can ask for a copy of everything we hold on you, or for it to be deleted, by emailing privacy@stormborne.studio.' }
    ]
  },
  terms: {
    title: 'Terms of Service',
    intro: 'These are the standard terms that apply when you use our website. Project work is governed by the separate Statement of Work signed at the start of an engagement.',
    sections: [
      { h: 'About this site', p: 'This website is run by Stormborne Studio Ltd (registered in England & Wales, no. 14829301). Everything on it is provided in good faith but without warranty.' },
      { h: 'Intellectual property', p: 'Our brand, copy, and case studies belong to us. Client logos are used with permission. Please don’t reproduce our content without asking.' },
      { h: 'Liability', p: 'We do our best to keep the site accurate and online, but we’re not liable for losses arising from using it. Project liability is governed by the signed SOW.' },
      { h: 'Governing law', p: 'These terms are governed by the laws of England & Wales.' }
    ]
  },
  cookies: {
    title: 'Cookies',
    intro: 'We don’t use cookies on this site. We use Plausible for analytics, which is cookieless and GDPR-friendly by default.',
    sections: [
      { h: 'Analytics', p: 'Plausible counts page views and rough referrers. It does not set cookies or fingerprint visitors.' },
      { h: 'Embeds', p: 'Some pages embed video from third parties (Vimeo). Those services may set their own cookies if you click play.' },
      { h: 'Changing your mind', p: 'There’s nothing to opt out of — but if you’d still like us to remove your IP from our analytics view, email privacy@stormborne.studio.' }
    ]
  }
};

export async function generateStaticParams() {
  return Object.keys(docs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const d = docs[params.slug];
  if (!d) return {};
  return { title: d.title, description: d.intro };
}

export default function LegalPage({ params }: { params: { slug: string } }) {
  const doc = docs[params.slug];
  if (!doc) return notFound();

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title={doc.title}
        intro={doc.intro}
      />
      <section className="py-16 md:py-24">
        <div className="container-page max-w-3xl">
          <div className="space-y-10">
            {doc.sections.map((s) => (
              <div key={s.h}>
                <h2 className="font-display text-2xl md:text-3xl tracking-[-0.02em]">{s.h}</h2>
                <p className="mt-3 text-ink/75 text-lg text-balance">{s.p}</p>
              </div>
            ))}
          </div>
          <p className="mt-16 text-xs font-mono uppercase tracking-[0.18em] text-mist">
            Last updated · June 2026
          </p>
        </div>
      </section>
    </>
  );
}
