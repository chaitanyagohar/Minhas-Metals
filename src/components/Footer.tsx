import Link from 'next/link';
import { formatAddress, nav, site } from '@/content/site';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>Precision sand-casting foundry at Dera Bassi, Punjab. Est. {site.founded}.</p>
          <p className="footer-tag">Casting strength. Delivering value.</p>
        </div>
        <div>
          <h2 className="ft-h">Works</h2>
          <address>{formatAddress(site.works)}</address>
          <h2 className="ft-h">Head office</h2>
          <address>{formatAddress(site.headOffice)}</address>
        </div>
        <div>
          <h2 className="ft-h">Contact</h2>
          <ul className="footer-list">
            <li><a href={site.phone.href}>{site.phone.display}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.catalogueHref} download>Catalogue (PDF)</a></li>
          </ul>
        </div>
        <div>
          <h2 className="ft-h">Company</h2>
          <ul className="footer-list">
            {nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
            <li><Link href="/privacy">Privacy notice</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer-base">
        <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
