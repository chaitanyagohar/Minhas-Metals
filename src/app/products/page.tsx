import { pageMetadata, productListJsonLd } from '@/lib/seo';
import { resolvedIndustries } from '@/lib/resolveProducts';
import { media } from '@/content/media';
import { PageHero } from '@/components/PageHero';
import { IndustryProducts } from '@/components/IndustryProducts';
import { JsonLd } from '@/components/JsonLd';
import { ClosingCta } from '@/components/ClosingCta';

export const metadata = pageMetadata({
  title: 'Castings for Earthmoving, Automotive, Agriculture, Industry and Railways',
  description: 'Tooth points, adapters, sprockets, gearbox housings, brake drums, steering knuckles, bearing housings and railway plates, cast to drawing by Minhas Metals.',
  path: '/products',
});

export default function ProductsPage() {
  const industries = resolvedIndustries();
  return (
    <>
      <PageHero
        eyebrow="Products"
        title={<>Parts poured for <span className="accent">five industries.</span></>}
        lead="Every part below is poured to the customer's drawing and grade. Choose a part to view it, or send us your own drawing."
        crumbs={[{ name: 'Products', path: '/products' }]}
        image={media.sandMould}
      >
        <nav aria-label="Industries" className="jump">
          {industries.map((ind) => <a key={ind.slug} href={`#${ind.slug}`}>{ind.name}</a>)}
        </nav>
      </PageHero>
      <IndustryProducts industries={industries} />
      <JsonLd data={productListJsonLd(industries)} />
      <ClosingCta />
    </>
  );
}
