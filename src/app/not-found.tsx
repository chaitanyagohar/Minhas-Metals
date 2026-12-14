import type { Metadata } from 'next';
import { Btn } from '@/components/Btn';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="phero" data-theme="dark">
      <div className="container phero-in front">
        <div className="phero-copy">
          <p className="label">Error 404</p>
          <h1 className="phero-title">This part isn&apos;t in our <span className="accent-text">catalogue.</span></h1>
          <p className="phero-lead">The page you are looking for has moved or never existed.</p>
          <div className="hero-actions">
            <Btn href="/" className="mag">Back to home</Btn>
            <Btn href="/products" variant="light" className="mag">Browse products</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
