import { site, whatsappHref } from '@/content/site';

// Phones only: the three ways to get in touch, always one tap away.
export function MobileCta() {
  return (
    <nav className="mcta" aria-label="Quick contact">
      <a href={site.phone.href}>Call</a>
      <a href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a href="/contact" className="mcta-main">Get a quote</a>
    </nav>
  );
}
