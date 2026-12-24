import { pageMetadata, productListJsonLd } from '@/lib/seo';
import { resolvedIndustries } from '@/lib/resolveProducts';
import { ProductsHero } from '@/components/PageHero';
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
      <ProductsHero
        eyebrow="Products"
        title={<>Wear parts and <span className="accent-text">engineered castings.</span></>}
        lead="Ground engaging tools, gearbox housings, brake components, bearing housings and railway plates, manufactured to customer drawings."
        crumbs={[{ name: 'Products', path: '/products' }]}
        industries={industries.map(({ slug, name }) => ({ slug, name }))}
      />
      <div className="products-wrap" data-theme="light">
        <IndustryProducts industries={industries} />
      </div>
      <JsonLd data={productListJsonLd(industries)} />
      <ClosingCta />
    </>
  );
}
