import Image from 'next/image';
import Link from 'next/link';
import { productImage } from '@/content/products';
import { resolvedIndustries } from '@/lib/resolveProducts';
import { Btn } from '@/components/Btn';

const cards: Record<string, { src: string; alt: string }> = {
  earthmoving: { src: '/images/parts/industry-earthmoving.jpg', alt: 'Side cutters cast by Minhas Metals' },
  automotive: { src: '/images/parts/industry-automotive.jpg', alt: 'Steering knuckle casting by Minhas Metals' },
  agriculture: { src: '/images/parts/industry-agriculture.jpg', alt: 'Tractor gearbox housing castings by Minhas Metals' },
  industrial: { src: '/images/parts/industry-industrial.jpg', alt: 'Impeller bearing housing casting by Minhas Metals' },
  railways: { src: '/images/parts/industry-railways.jpg', alt: '160 kN plate made by Minhas Metals for railway use' },
};

export function HomeProducts() {
  const industries = resolvedIndustries();
  return (
    <section className="hprod hprod-light" data-theme="light" data-st="- - hide none" aria-labelledby="hprod-title">
      <div className="container front">
        <div className="hprod-head">
          <div>
            <p className="label">Products</p>
            <h2 id="hprod-title" className="xh2">Product range by industry.</h2>
            <p className="hprod-lead">Ground engaging tools, housings, brake parts and engineered castings, supplied to customer drawings.</p>
          </div>
          <Btn href="/products" variant="ghost">View all products</Btn>
        </div>
        <div className="hprod-grid">
          {industries.map((ind, i) => {
            const c = cards[ind.slug];
            if (!c) return null;
            return (
              <Link key={ind.slug} href={`/products#${ind.slug}`} className="hprod-card" data-r>
                <div className="hprod-img">
                  <Image src={c.src} alt={c.alt} fill sizes="(min-width: 900px) 33vw, 100vw" style={{ objectFit: 'cover' }} />
                </div>
                <span className="hprod-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{ind.name}</h3>
                <ul className="hprod-list">
                  {ind.products.filter((p) => productImage(p)).slice(0, 4).map((p) => <li key={p.slug}>{p.name}</li>)}
                </ul>
                <span className="hprod-more">View product range</span>
              </Link>
            );
          })}
        </div>
        <div className="hprod-cta" data-r>
          <p>Looking for a part that is not listed? We develop castings to customer drawings.</p>
          <Btn href="/contact" className="mag">Request a quotation</Btn>
        </div>
      </div>
    </section>
  );
}
