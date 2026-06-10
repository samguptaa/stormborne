import { principles } from '@/lib/content';
import { Reveal } from './Reveal';

export function Principles() {
  return (
    <section className="py-24 md:py-36 bg-cream">
      <div className="container-page">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr] items-end mb-14">
          <div>
            <div className="eyebrow mb-4">How we think</div>
            <h2 className="font-display text-display-lg">
              Four
              <br />
              <span className="italic text-storm">principles.</span>
            </h2>
          </div>
          <p className="text-ink/65 text-lg max-w-xl">
            We don’t have a 40-page culture deck. We have four ideas we measure
            ourselves against, every week. If you ever feel them slipping, we want
            you to call it out.
          </p>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 md:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} as="li" className="bg-cream p-8 md:p-12 group hover:bg-ink transition-colors duration-500">
              <div className="font-mono text-xs text-storm mb-6 group-hover:text-bolt">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="font-display text-3xl tracking-[-0.02em] group-hover:text-bone transition-colors">
                {p.title}
              </h3>
              <p className="mt-4 text-ink/70 group-hover:text-bone/75 transition-colors text-balance">
                {p.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
