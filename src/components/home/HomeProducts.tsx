import Image from 'next/image';
import Link from 'next/link';
import { productImage } from '@/content/products';
import { resolvedIndustries } from '@/lib/resolveProducts';
import { Btn } from '@/components/Btn';

const cards: Record<string, { src: string; alt: string }> = {
  earthmoving: { src: '/images/industries/earthmoving.jpg', alt: 'Side cutters cast by Minhas Metals' },
  automotive: { src: '/images/industries/automotive.jpg', alt: 'Steering knuckle casting by Minhas Metals' },
  agriculture: { src: '/images/industries/agriculture.jpg', alt: 'Tractor gearbox housing castings by Minhas Metals' },
  industrial: { src: '/images/industries/industrial.jpg', alt: 'Impeller bearing housing casting by Minhas Metals' },
  railways: { src: '/images/industries/railways.jpg', alt: '160 kN plate made by Minhas Metals for railway use' },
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
                <div className="hprod-img">
                  <Image src={c.src} alt={c.alt} fill sizes="(min-width: 900px) 33vw, 100vw" style={{ objectFit: 'cover' }} />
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
        <div className="hprod-cta" data-r>
          <p>Part not listed? We cast to your drawing.</p>
          <Btn href="/contact" className="mag">Send your drawing</Btn>
        </div>
      </div>
    </section>
  );
}
