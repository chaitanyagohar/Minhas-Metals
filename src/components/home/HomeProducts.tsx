import Image from 'next/image';
import Link from 'next/link';
import { productImage } from '@/content/products';
import { resolvedIndustries } from '@/lib/resolveProducts';
import { Btn } from '@/components/Btn';

const cards: Record<string, { src: string; alt: string }> = {
  earthmoving: { src: '/images/products/side-cutters.jpg', alt: 'Side cutters and tooth adapters cast by Minhas Metals' },
  automotive: { src: '/images/products/steering-knuckle.jpg', alt: 'Steering knuckle casting by Minhas Metals' },
  agriculture: { src: '/images/products/tractor-gearbox-housing.jpg', alt: 'Tractor gearbox housing casting by Minhas Metals' },
  industrial: { src: '/images/products/impeller-bearing-housing.jpg', alt: 'Impeller bearing housing casting by Minhas Metals' },
  railways: { src: '/images/products/plate-160kn.jpg', alt: '160 kN plate made by Minhas Metals for railway use' },
};

export function HomeProducts() {
  const industries = resolvedIndustries();
  return (
    <section className="hprod" data-theme="dark" data-st="- - hide none" aria-labelledby="hprod-title">
      <div className="container front">
        <div className="hprod-head">
          <div>
            <p className="label">Products</p>
            <h2 id="hprod-title" className="xh2">Poured for five industries.</h2>
            <p className="hprod-lead">A few of the parts we cast to customer drawings and grades.</p>
          </div>
          <Btn href="/products" variant="light">All products</Btn>
        </div>
        <div className="hprod-grid">
          {industries.map((ind, i) => {
            const c = cards[ind.slug];
            if (!c) return null;
            return (
              <Link key={ind.slug} href={`/products#${ind.slug}`} className="hprod-card" data-cursor="View" data-r>
                <div className="hprod-img is-contain">
                  <Image src={c.src} alt={c.alt} fill sizes="(min-width: 900px) 33vw, 100vw" style={{ objectFit: 'contain' }} />
                </div>
                <span className="hprod-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{ind.name}</h3>
                <ul className="hprod-list">
                  {ind.products.filter((p) => productImage(p)).slice(0, 4).map((p) => <li key={p.slug}>{p.name}</li>)}
                </ul>
                <span className="hprod-more">View the range</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
