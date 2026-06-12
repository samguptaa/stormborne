import type { Metadata } from 'next';
import { UnsubscribeForm } from '@/components/UnsubscribeForm';

export const metadata: Metadata = {
  title: 'Unsubscribe',
  description:
    'Confirm that you want to unsubscribe from Stormborne emails. Your address will be removed from all communications.',
  robots: { index: false, follow: false }
};

export default function UnsubscribePage() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center pt-32 pb-24 overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-50 mask-fade-b pointer-events-none" />
      <div className="container-page relative max-w-2xl">
        <UnsubscribeForm />
      </div>
    </section>
  );
}
