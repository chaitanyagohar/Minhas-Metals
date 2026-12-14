import { pageMetadata } from '@/lib/seo';
import { formatAddress, site, whatsappHref } from '@/content/site';
import { media } from '@/content/media';
import { PageHero } from '@/components/PageHero';
import { EnquiryForm } from '@/components/EnquiryForm';

export const metadata = pageMetadata({
  title: 'Request a Quote: Send Your Casting Drawing',
  description: 'Send your drawing, grade, annual volume and target price. Minhas Metals replies with a quotation showing tooling cost and lead time separately.',
  path: '/contact',
});

export default function ContactPage() {
  const mapQuery = encodeURIComponent(`${site.legalName}, ${formatAddress(site.works)}`);
  return (
    <>
      <PageHero
        eyebrow="Contact and quotation"
        title={<>Request a <span className="accent">quotation.</span></>}
        lead="Share your drawing with the grade, the annual volume and a target price. You will get a quotation with tooling cost and lead time shown separately."
        crumbs={[{ name: 'Contact', path: '/contact' }]}
        image={media.cnc}
      />
      <section className="section">
        <div className="container contact-grid">
          <div className="form-card"><EnquiryForm /></div>
          <aside aria-label="Contact details" className="contact-side">
            <dl className="contact-list">
              <div><dt>Call</dt><dd><a href={site.phone.href}>{site.phone.display}</a></dd></div>
              <div><dt>WhatsApp</dt><dd><a href={whatsappHref} target="_blank" rel="noopener noreferrer">Chat with us</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              <div><dt>{site.works.label}</dt><dd><address>{formatAddress(site.works)}</address></dd></div>
              <div><dt>{site.headOffice.label}</dt><dd><address>{formatAddress(site.headOffice)}</address></dd></div>
            </dl>
            <iframe className="map" title="Map showing the Minhas Metals works at Dera Bassi, Punjab" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </aside>
        </div>
      </section>
    </>
  );
}
