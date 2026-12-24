import { pageMetadata } from '@/lib/seo';
import { formatAddress, site } from '@/content/site';
import { ContactHero } from '@/components/PageHero';
import { EnquiryForm } from '@/components/EnquiryForm';

export const metadata = pageMetadata({
  title: 'Request a Quotation: Submit Your Casting Drawing',
  description: 'Submit your drawing with the material grade, annual volume and target price. Minhas Metals responds with a quotation stating tooling cost and lead time separately.',
  path: '/contact',
});

export default function ContactPage() {
  const mapQuery = encodeURIComponent(`${site.legalName}, ${formatAddress(site.works)}`);
  return (
    <>
      <ContactHero
        eyebrow="Contact and quotation"
        title={<>Contact Minhas Metals.</>}
        lead="For product enquiries, quotations and technical discussions, please contact our team or submit the enquiry form with your drawing."
        crumbs={[{ name: 'Contact', path: '/contact' }]}
      />
      <section className="section" data-theme="light">
        <div className="container contact-grid">
          <EnquiryForm />
          <aside aria-label="Contact details">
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
