import Link from 'next/link';

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36 bg-bone">
      <div className="container-page relative">
        <div className="relative rounded-[2rem] md:rounded-[2.5rem] surface-ink p-10 md:p-20 overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-70"
            style={{
              backgroundImage:
                'radial-gradient(circle at 90% 10%, rgba(232,255,82,0.18), transparent 45%), radial-gradient(circle at 10% 90%, rgba(91,91,255,0.30), transparent 50%)'
            }}
          />
          <div className="relative grid gap-10 md:grid-cols-[1.5fr_1fr] items-end">
            <div>
              <div className="eyebrow text-bone/50 mb-6">Let’s build something</div>
              <h2 className="font-display text-display-lg text-bone leading-[0.95]">
                You have a storm
                <br />
                to weather.
                <br />
                <span className="italic text-bolt">We were born for this.</span>
              </h2>
              <p className="mt-8 max-w-xl text-bone/70 text-lg">
                Tell us what you’re building, what’s slowing you down, or what
                metric you need to move. We reply within one business day.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-bolt text-base">
                  Start a project →
                </Link>
                <a href="mailto:hello@stormborne.studio" className="btn-ghost text-base text-bone border-bone/25 hover:bg-bolt hover:text-ink hover:border-bolt">
                  hello@stormborne.studio
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Tile label="Slots remaining" value="4" sub="for Q3 2026" />
              <Tile label="Reply time" value="< 1 day" sub="business hours" />
              <Tile label="First call" value="30 min" sub="no obligation" />
              <Tile label="Quote" value="Fixed" sub="no surprises" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tile({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-bone/10 bg-ink/40 backdrop-blur p-5">
      <div className="eyebrow text-bone/50 mb-2">{label}</div>
      <div className="font-display text-3xl text-bone">{value}</div>
      <div className="text-xs text-bone/55 mt-1">{sub}</div>
    </div>
  );
}
