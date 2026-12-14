import Image from 'next/image';
import Link from 'next/link';
import { productImage } from '@/content/products';
import { resolvedIndustries } from '@/lib/resolveProducts';
import { Eyebrow } from '@/components/Spec';

// 16:10 covers made from the same cut-out product photos (public/images/industries).
const cover: Record<string, { src: string; alt: string }> = {
  earthmoving: { src: '/images/industries/earthmoving.jpg', alt: 'Side cutters cast by Minhas Metals' },
  automotive: { src: '/images/industries/automotive.jpg', alt: 'Steering knuckle casting' },
  agriculture: { src: '/images/industries/agriculture.jpg', alt: 'Tractor gearbox housing castings' },
  industrial: { src: '/images/industries/industrial.jpg', alt: 'Impeller bearing housing casting' },
  railways: { src: '/images/industries/railways.jpg', alt: '160 kN railway plate' },
};

export function Industries() {
  const industries = resolvedIndustries();
  return (
    <section className="section" aria-labelledby="ind-title">
      <div className="container">
        <div className="head head-row" data-r>
          <div>
            <Eyebrow>Products</Eyebrow>
            <h2 id="ind-title" className="h2">Poured for five industries.</h2>
          </div>
          <Link href="/products" className="tlink">See all products <span aria-hidden="true">→</span></Link>
        </div>
        <ul className="ind-grid">
          {industries.map((ind) => {
            const c = cover[ind.slug];
            const shown = ind.products.filter((p) => productImage(p));
            return (
              <li key={ind.slug} data-r>
                <Link href={`/products#${ind.slug}`} className="ind-card">
                  {c && (
                    <span className="ind-img">
                      <Image src={c.src} alt={c.alt} fill sizes="(min-width: 900px) 33vw, 100vw" style={{ objectFit: 'cover' }} />
                    </span>
                  )}
                  <span className="ind-body">
                    <span className="ind-name">{ind.name}</span>
                    <span className="ind-list">{shown.slice(0, 3).map((p) => p.name).join(', ')}</span>
                    <span className="ind-more">{ind.products.length} {ind.products.length === 1 ? 'part' : 'parts'} <span aria-hidden="true">→</span></span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
