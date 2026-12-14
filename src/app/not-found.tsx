import type { Metadata } from 'next';
import { Btn } from '@/components/Btn';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="phero phero-plain">
      <div className="container phero-grid phero-solo">
        <div className="phero-copy">
        <p className="eyebrow">Error 404</p>
        <h1 className="phero-title">This part isn&apos;t in our <span className="accent">catalogue.</span></h1>
        <p className="phero-lead">The page you are looking for has moved or never existed.</p>
        <div className="acts">
          <Btn href="/" icon="→">Back to home</Btn>
          <Btn href="/products" variant="outline">Browse products</Btn>
        </div>
        </div>
      </div>
    </section>
  );
}
