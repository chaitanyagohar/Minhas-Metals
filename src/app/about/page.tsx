import Image from 'next/image';
import { pageMetadata } from '@/lib/seo';
import { media } from '@/content/media';
import { materialsText, site } from '@/content/site';
import { strengths } from '@/content/capabilities';
import { PageHero } from '@/components/PageHero';
import { Eyebrow } from '@/components/Spec';
import { Clients } from '@/components/Clients';
import { ClosingCta } from '@/components/ClosingCta';

export const metadata = pageMetadata({
  title: 'About Us: Precision Sand-Casting Foundry Since 2018',
  description: `Minhas Metals is a precision sand-casting foundry at Dera Bassi, Punjab, established in ${site.founded}, making castings in ${materialsText} for OEMs.`,
  path: '/about',
});

const gallery = [
  { m: media.furnace, l: 'Melting shop' },
  { m: media.moulding, l: 'Machine moulding' },
  { m: media.sandPlant, l: 'Sand preparation' },
  { m: media.blasting, l: 'Shot blasting' },
  { m: media.machineShop, l: 'Machine shop' },
  { m: media.lab, l: 'Testing laboratory' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Minhas Metals"
        title={<>A foundry built for the <span className="accent">repeat order.</span></>}
        lead={`Since ${site.founded} we have made castings in ${materialsText} at Dera Bassi, Punjab, for OEMs in earthmoving, agriculture, automotive, industry and railways.`}
        crumbs={[{ name: 'About', path: '/about' }]}
        image={media.plant}
      />
      <section className="section" aria-labelledby="who-title">
        <div className="container split">
          <div data-r>
            <Eyebrow>Who we are</Eyebrow>
            <h2 id="who-title" className="h2">Poured to your drawing. Matched every month.</h2>
            <p className="lead">Most of what leaves our foundry is a repeat part for an original equipment manufacturer. The chemistry, the hardness and the finish have to land in the same place every month, not only on the first sample.</p>
            <p>We work to your drawing and your grade, and quote with tooling cost and lead time shown separately, so you can see exactly what you are paying for.</p>
          </div>
          <figure className="photo photo-45" data-r>
            <Image src={media.sandMould.src} alt={media.sandMould.alt} fill sizes="(min-width: 900px) 45vw, 100vw" style={{ objectFit: 'cover' }} />
          </figure>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="str-title">
        <div className="container">
          <div className="head" data-r>
            <Eyebrow>Our strengths</Eyebrow>
            <h2 id="str-title" className="h2">Why customers come back.</h2>
          </div>
          <ul className="svc-list">
            {strengths.map((s) => (
              <li key={s.title} data-r>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section" aria-labelledby="plant-title">
        <div className="container">
          <div className="head" data-r>
            <Eyebrow>Our facility</Eyebrow>
            <h2 id="plant-title" className="h2">The works at Dera Bassi.</h2>
          </div>
          <ul className="gallery">
            {gallery.map((g) => (
              <li key={g.l} data-r>
                <figure>
                  <div className="photo photo-32"><Image src={g.m.src} alt={g.m.alt} fill sizes="(min-width: 900px) 33vw, 100vw" style={{ objectFit: 'cover' }} /></div>
                  <figcaption>{g.l}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Clients />
      <ClosingCta />
    </>
  );
}
