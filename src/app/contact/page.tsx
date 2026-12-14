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
      <PageHero actions={false}
        eyebrow="Contact and quotation"
        title={<>Send a drawing. <span className="accent-text">Get a real number.</span></>}
        lead="Share your drawing with the grade, the annual volume and a target price. You will get a quotation with tooling cost and lead time shown separately."
        crumbs={[{ name: 'Contact', path: '/contact' }]}
        image={media.drawing}
      />
      <section className="section" data-theme="light">
        <div className="container contact-grid">
          <EnquiryForm />
          <aside aria-label="Contact details">
            <div className="contact-block">
              <h2 className="label">Call or WhatsApp</h2>
              <p><a href={site.phone.href} className="contact-big">{site.phone.display}</a></p>
              <p><a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="text-link">Chat on WhatsApp</a></p>
            </div>
            <div className="contact-block">
              <h2 className="label">Email</h2>
              <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
            </div>
            <div className="contact-block">
              <h2 className="label">{site.works.label}</h2>
              <address>{formatAddress(site.works)}</address>
            </div>
            <div className="contact-block">
              <h2 className="label">{site.headOffice.label}</h2>
              <address>{formatAddress(site.headOffice)}</address>
            </div>
            <iframe className="map" title="Map showing the Minhas Metals works at Dera Bassi, Punjab" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </aside>
        </div>
      </section>
    </>
  );
}
