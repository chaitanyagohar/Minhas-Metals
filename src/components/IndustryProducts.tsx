'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { productImage, type Industry, type Product } from '@/content/products';
import { Media } from './Media';
import { Btn } from './Btn';

export function IndustryProducts({ industries }: { industries: Industry[] }) {
  const [sel, setSel] = useState<{ p: Product; i: Industry } | null>(null);
  const [shot, setShot] = useState(0);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (sel && !d.open) d.showModal();
    if (!sel && d.open) d.close();
  }, [sel]);

  const open = (p: Product, i: Industry) => {
    setShot(0);
    setSel({ p, i });
  };

  const photos = sel ? ([productImage(sel.p), ...(sel.p.gallery ?? [])].filter(Boolean) as string[]) : [];

  return (
    <>
      {industries.map((ind, idx) => {
        const shown = ind.products.filter((p) => productImage(p));
        const others = ind.products.filter((p) => !productImage(p));
        return (
          <section key={ind.slug} id={ind.slug} className="industry" aria-labelledby={`${ind.slug}-title`}>
            <div className="container">
              <div className="industry-head">
                <p className="label">{String(idx + 1).padStart(2, '0')} / {ind.eyebrow}</p>
                <h2 id={`${ind.slug}-title`} className="xh2">{ind.name}</h2>
                <p className="lead">{ind.intro}</p>
              </div>
              {shown.length > 0 && (
                <ul className="product-grid">
                  {shown.map((p) => (
                    <li key={p.slug} data-reveal>
                      <button type="button" className="product-card" aria-haspopup="dialog" aria-label={`View ${p.name}`} data-cursor="View" onClick={() => open(p, ind)}>
                        <Media src={productImage(p)} fit="cover" alt={`${p.name} casting by Minhas Metals`} label={p.name} ratio="1 / 1" sizes="(min-width: 900px) 25vw, 50vw" />
                        <span className="product-name">{p.name}</span>
                        <span className="product-view">{p.gallery?.length ? `View ${p.gallery.length + 1} photos` : 'View part'}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <p className="ind-cta"><Link href={`/contact?part=${encodeURIComponent(ind.name + ' part')}`}>Need a part like these? Send your drawing <span aria-hidden="true">→</span></Link></p>
              {others.length > 0 && (
                <p className="also-cast"><span className="label">Also cast to drawing</span>{others.map((p) => p.name).join(' · ')}</p>
              )}
            </div>
          </section>
        );
      })}
      <dialog
        ref={dlg}
        className="product-dialog"
        aria-labelledby="pd-title"
        onClose={() => setSel(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSel(null);
        }}
      >
        {sel && (
          <div className="pd-inner">
            <div className="pd-media">
              <Media src={photos[shot]} fit="cover" alt={`${sel.p.name} casting by Minhas Metals`} label={sel.p.name} ratio="1 / 1" />
              {photos.length > 1 && (
                <div className="pd-thumbs">
                  {photos.map((src, i) => (
                    <button key={src} type="button" className={i === shot ? 'is-on' : ''} aria-label={`Show photo ${i + 1} of ${photos.length}`} aria-pressed={i === shot} onClick={() => setShot(i)}>
                      <Image src={src} alt="" fill sizes="96px" style={{ objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="pd-body">
              <p className="label">{sel.i.name}</p>
              <h3 id="pd-title" className="display-m">{sel.p.name}</h3>
              <p>{sel.p.summary}</p>
              {sel.p.material && <p className="pd-material"><span className="label">Material</span>{sel.p.material}</p>}
              <p className="muted">Poured to your drawing and grade, shot-blasted and fettled, and machined where the drawing calls for it.</p>
              <div className="pd-actions">
                <Btn href={`/contact?part=${encodeURIComponent(sel.p.name)}`}>Enquire about this part</Btn>
                <Btn variant="ghost" icon="×" onClick={() => setSel(null)}>Close</Btn>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
