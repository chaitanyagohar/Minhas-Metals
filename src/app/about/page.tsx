import { pageMetadata } from '@/lib/seo';
import { media } from '@/content/media';
import { PageHero } from '@/components/PageHero';
import { Media } from '@/components/Media';
import { Clients } from '@/components/Clients';
import { materialsText } from '@/content/site';
import { ClosingCta } from '@/components/ClosingCta';

export const metadata = pageMetadata({
  title: 'About Us: Precision Sand-Casting Foundry Since 2018',
  description: 'Minhas Metals is a precision sand-casting foundry at Dera Bassi, Punjab, established in 2018, pouring ferrous and non-ferrous castings for OEMs.',
  path: '/about',
});

const facility = [
  { m: media.furnace, l: 'Melting shop' },
  { m: media.moulding, l: 'Machine moulding' },
  { m: media.sandPlant, l: 'Sand preparation' },
  { m: media.blasting, l: 'Shot blasting' },
  { m: media.machineShop, l: 'CNC machine shop' },
  { m: media.lab, l: 'Testing laboratory' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Minhas Metals"
        title={<>A foundry built for the <span className="accent-text">repeat order.</span></>}
        lead={`Since 2018 we have made castings in ${materialsText} at Dera Bassi, Punjab, for OEMs in earthmoving, agriculture, automotive, industry and railways.`}
        crumbs={[{ name: 'About', path: '/about' }]}
        image={media.plant}
      />
      <section className="section" data-theme="light">
        <div className="container split-block">
          <div className="prose">
            <p className="label">Who we are</p>
            <h2 className="xh2" data-r>Poured to your drawing. Matched every month.</h2>
            <p>Most of what leaves our foundry is a repeat part for an original equipment manufacturer. The chemistry, the hardness and the finish have to land in the same place every month, not only on the first sample.</p>
            <p>We work to your drawing and your grade, and quote with tooling cost and lead time shown separately, so you can see exactly what you are paying for.</p>
          </div>
          <div data-reveal="clip"><Media src={media.sandMould.src} alt={media.sandMould.alt} label="Sand mould" ratio="4 / 5" /></div>
        </div>
      </section>
      <section className="section section-alt" data-theme="light">
        <div className="container split-block reverse">
          <div className="prose">
            <p className="label">How we work</p>
            <h2 className="xh2" data-r>From the furnace to the finished part.</h2>
            <p>Melting, moulding, blasting, testing and machining are all done by our own team at Dera Bassi, so a part stays with us from the first pour to dispatch.</p>
            <p>That is why the hundredth casting off a pattern matches the first in chemistry, in hardness and in finish.</p>
            <ul className="inhouse-list">
              {['Melting', 'Moulding', 'Shot blasting', 'Testing', 'Machining', 'Laser and plasma cutting', 'Heat treatment'].map((s) => (
                <li key={s}><span>{s}</span><span className="label">{s === 'Heat treatment' ? 'Coming soon' : 'In-house'}</span></li>
              ))}
            </ul>
          </div>
          <div data-reveal="clip"><Media src={media.furnace.src} alt={media.furnace.alt} label="Melting shop" ratio="4 / 5" /></div>
        </div>
      </section>
      <section className="section" data-theme="light">
        <div className="container">
          <div className="section-head">
            <p className="label">The facility</p>
            <h2 className="xh2" data-r>Inside the works at Dera Bassi.</h2>
          </div>
          <div className="gallery">
            {facility.map((f) => (
              <figure key={f.l} data-reveal>
                <Media src={f.m.src} alt={f.m.alt} label={f.l} ratio="4 / 3" />
                <figcaption>{f.l}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <Clients theme="dark" />
      <ClosingCta />
    </>
  );
}
