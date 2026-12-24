import type { Metadata } from 'next';
import { Btn } from '@/components/Btn';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="phero" data-theme="dark">
      <div className="container phero-in front">
        <div className="phero-copy">
          <p className="label">Error 404</p>
          <h1 className="phero-title">Page <span className="accent-text">not found.</span></h1>
          <p className="phero-lead">The page you requested has been moved or is no longer available.</p>
          <div className="hero-actions">
            <Btn href="/" className="mag">Return to home</Btn>
            <Btn href="/products" variant="light" className="mag">View products</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
