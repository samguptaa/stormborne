import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="relative min-h-[80vh] flex items-center pt-32">
      <div className="absolute inset-0 grid-lines opacity-50 mask-fade-b pointer-events-none" />
      <div className="container-page relative">
        <div className="pill mb-6">404 · Out of frame</div>
        <h1 className="font-display text-display-xl max-w-[14ch]">
          That page <span className="italic text-storm">drifted off course.</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg text-ink/70">
          The link you followed might be stale, or we may have moved something. Try the
          home page, the work, or send us a note if you’re looking for something specific.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">Take me home →</Link>
          <Link href="/work" className="btn-ghost">See the work</Link>
          <Link href="/contact" className="btn-ghost">Contact</Link>
        </div>
      </div>
    </section>
  );
}
