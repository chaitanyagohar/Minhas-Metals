import { pageMetadata, productListJsonLd } from '@/lib/seo';
import { resolvedIndustries } from '@/lib/resolveProducts';
import { media } from '@/content/media';
import { PageHero } from '@/components/PageHero';
import { IndustryProducts } from '@/components/IndustryProducts';
import { JsonLd } from '@/components/JsonLd';
import { ClosingCta } from '@/components/ClosingCta';
import { Btn } from '@/components/Btn';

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
        title={<>Parts poured for <span className="accent-text">five industries.</span></>}
        lead="Every part below is poured to the customer's drawing and grade. Choose a part to view it, or send us your own drawing for a quotation."
        crumbs={[{ name: 'Products', path: '/products' }]}
        image={media.excavator}
      />
      <div className="products-wrap" data-theme="light">
        <nav aria-label="Industries" className="jump-nav container">
          <ul>
            {industries.map((ind) => (
              <li key={ind.slug}><Btn href={`#${ind.slug}`} variant="ghost" icon="↓">{ind.name}</Btn></li>
            ))}
          </ul>
        </nav>
        <IndustryProducts industries={industries} />
      </div>
      <JsonLd data={productListJsonLd(industries)} />
      <ClosingCta />
    </>
  );
}
