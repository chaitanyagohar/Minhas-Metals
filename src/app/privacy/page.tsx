import { pageMetadata } from '@/lib/seo';
import { site } from '@/content/site';
import { PageHero } from '@/components/PageHero';

export const metadata = pageMetadata({
  title: 'Privacy Notice',
  description: 'How Minhas Metals collects and uses the details you share through our enquiry form.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero actions={false} eyebrow="Legal" title="Privacy notice" lead="Last updated November 2026." crumbs={[{ name: 'Privacy notice', path: '/privacy' }]} />
      <section className="section" data-theme="light" data-st="- - hide none">
        <div className="container prose legal">
          <h2 className="display-s">Who we are</h2>
          <p>{site.legalName} operates this website. You can contact us at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <h2 className="display-s">What we collect</h2>
          <p>When you send an enquiry, we collect your name, company, email address, phone number, the details of your enquiry and any drawing you attach. Our server also processes your IP address briefly to prevent spam.</p>
          <h2 className="display-s">Why we use it</h2>
          <p>We use these details only to respond to your enquiry and prepare a quotation. We do not sell your details.</p>
          <h2 className="display-s">Who processes it</h2>
          <p>Enquiries are delivered to our inbox through an email delivery provider. If analytics is enabled, Google Analytics measures site usage with cookies.</p>
          <h2 className="display-s">How long we keep it</h2>
          <p>We keep enquiry details for as long as needed to handle the enquiry and any business that follows, then delete them.</p>
          <h2 className="display-s">Your rights</h2>
          <p>Under the Digital Personal Data Protection Act, 2023, you can ask to access, correct or erase your personal data, withdraw consent, or raise a grievance by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </section>
    </>
  );
}
