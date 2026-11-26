import Link from 'next/link';
import { formatAddress, nav, site } from '@/content/site';
import { FitWordmark } from './FitWordmark';
import { Btn } from './Btn';

export function Footer() {
  return (
    <footer className="site-footer" data-theme="dark">
      <div className="container footer-grid">
        <div className="footer-sign">
          <p className="footer-signoff">Casting strength.<br /><span>Delivering value.</span></p>
          <Btn href="/contact" className="mag">Send a drawing</Btn>
        </div>
        <div>
          <h2 className="label">Works</h2>
          <address>{formatAddress(site.works)}</address>
        </div>
        <div>
          <h2 className="label">Head office</h2>
          <address>{formatAddress(site.headOffice)}</address>
        </div>
        <div>
          <h2 className="label">Contact</h2>
          <ul className="footer-list">
            <li><a href={site.phone.href}>{site.phone.display}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.catalogueHref} download>Download catalogue (PDF)</a></li>
          </ul>
        </div>
        <div>
          <h2 className="label">Explore</h2>
          <ul className="footer-list">
            {nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
            <li><Link href="/privacy">Privacy notice</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer-base">
        <p>© {new Date().getFullYear()} {site.legalName} All rights reserved.</p>
        <p>Precision sand-casting foundry, Dera Bassi, Punjab.</p>
      </div>
      <div className="container">
        <FitWordmark />
      </div>
    </footer>
  );
}
