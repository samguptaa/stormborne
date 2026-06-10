import { clients } from '@/lib/content';

export function LogoMarquee() {
  const row = [...clients, ...clients];
  return (
    <section className="border-y border-ink/8 bg-bone py-8 overflow-hidden marquee-mask">
      <div className="container-page mb-6">
        <div className="eyebrow text-center">Trusted by ambitious teams across the UK, EU and US</div>
      </div>
      <div className="flex animate-marquee whitespace-nowrap will-change-transform">
        {row.map((c, i) => (
          <div
            key={`${c}-${i}`}
            className="px-8 md:px-14 font-display text-[1.6rem] md:text-[2.2rem] tracking-[-0.02em] text-ink/55 hover:text-ink transition-colors flex items-center gap-3"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-storm/60" />
            {c}
          </div>
        ))}
      </div>
    </section>
  );
}
