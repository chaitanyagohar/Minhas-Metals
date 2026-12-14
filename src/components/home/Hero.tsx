import Image from 'next/image';
import { media } from '@/content/media';
import { materialsText, site } from '@/content/site';
import { Btn } from '@/components/Btn';

// The one place the key numbers appear on the home page.
const facts = [
  { v: `${site.facts.castingTonsPerMonth} t`, l: 'Castings per month' },
  { v: `${site.facts.fabricationTonsPerMonth} t`, l: 'Fabrication per month' },
  { v: `${site.facts.maxPieceKg} kg`, l: 'Largest single piece' },
  { v: `${site.facts.facilitySqFt} sq ft`, l: 'Facility at Dera Bassi' },
];

export function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Sand-casting foundry · Dera Bassi, Punjab</p>
            <h1 id="hero-title" className="hero-title">Stronger parts.<br /><span className="accent">Longer life.</span></h1>
            <p className="hero-lead">Castings in {materialsText}, poured to your drawing and machined in-house for OEMs.</p>
            <div className="acts">
              <Btn href="/contact" icon="→">Request a quote</Btn>
              <Btn href={site.catalogueHref} variant="outline" download icon="↓">Catalogue (PDF)</Btn>
            </div>
          </div>
          <div className="hero-media">
            <Image src={media.hero.src} alt={media.hero.alt} fill priority sizes="(min-width: 960px) 50vw, 100vw" style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </section>
      <section className="facts-band" aria-label="Facts">
        <dl className="container facts">
          {facts.map((f) => (
            <div key={f.l}>
              <dt>{f.l}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
