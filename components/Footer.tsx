import Link from 'next/link';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="surface-ink relative overflow-hidden">
      <div className="container-page py-20 md:py-28">
        <div className="grid gap-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo variant="bone" />
            <p className="mt-6 max-w-sm text-bone/70 text-balance">
              A web design and AI automation studio for businesses that need both taste and torque.
              Based in the UK, working with teams across the globe.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn-bolt">
                Start a project →
              </Link>
              <a
                href="mailto:hello@stormborne.studio"
                className="text-sm text-bone/70 hover:text-bolt link-anim"
              >
                hello@stormborne.studio
              </a>
            </div>
          </div>

          <FooterCol
            title="Studio"
            links={[
              { href: '/about', label: 'About' },
              { href: '/process', label: 'Process' },
              { href: '/work', label: 'Work' },
              { href: '/insights', label: 'Insights' },
              { href: '/contact', label: 'Contact' }
            ]}
          />
          <FooterCol
            title="Services"
            links={[
              { href: '/services/web-design', label: 'Web Design' },
              { href: '/services/web-development', label: 'Website Development' },
              { href: '/services/bespoke-platforms', label: 'Bespoke Platforms' },
              { href: '/services/ai-chatbot', label: 'AI Chatbot' },
              { href: '/services/ai-voice-agent', label: 'AI Voice Agent' },
              { href: '/services/ai-automation', label: 'AI Automation' },
              { href: '/services/crm-integration', label: 'CRM Integration' },
              { href: '/services/data-pipelines', label: 'Data Pipelines' },
              { href: '/services', label: 'All services →' }
            ]}
          />
          <FooterCol
            title="Get in touch"
            links={[
              { href: 'mailto:hello@stormborne.studio', label: 'hello@stormborne.studio' },
              { href: 'tel:+441615550142', label: '+44 161 555 0142' },
              { href: 'https://cal.com/stormborne', label: 'Book a call' },
              { href: 'https://www.linkedin.com/', label: 'LinkedIn' },
              { href: 'https://read.cv/stormborne', label: 'Read.cv' }
            ]}
          />
        </div>

        <div className="mt-20 flex flex-col md:flex-row items-start md:items-end justify-between gap-8 border-t border-bone/10 pt-8">
          <div className="font-display text-[18vw] leading-[0.85] tracking-[-0.04em] text-bone/8 select-none md:hidden">
            Stormborne
          </div>
          <div className="font-display text-[12.5vw] leading-[0.8] tracking-[-0.04em] text-bone/10 select-none hidden md:block flex-1 -mb-8">
            Stormborne
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs font-mono uppercase tracking-[0.18em] text-bone/50">
          <div>© 2026 Stormborne Studio Ltd · Reg 14829301</div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/legal/privacy" className="link-anim hover:text-bone">Privacy</Link>
            <Link href="/legal/terms" className="link-anim hover:text-bone">Terms</Link>
            <Link href="/legal/cookies" className="link-anim hover:text-bone">Cookies</Link>
            <span className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-bolt animate-pulse-bolt" />
              Booking projects · Q3 2026
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <div className="eyebrow text-bone/50 mb-5">{title}</div>
      <ul className="flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="text-bone/80 hover:text-bolt link-anim text-sm">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
