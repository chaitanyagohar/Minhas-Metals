import { pageMetadata } from '@/lib/seo';
import { media } from '@/content/media';
import { PageHero } from '@/components/PageHero';
import { Media } from '@/components/Media';
import { Capacity } from '@/components/Capacity';
import { QualityBlock } from '@/components/QualityBlock';
import { ClosingCta } from '@/components/ClosingCta';

export const metadata = pageMetadata({
  title: 'About Us: Precision Sand-Casting Foundry Since 2018',
  description: 'Minhas Metals is a precision sand-casting foundry at Dera Bassi, Punjab, established in 2018, pouring ferrous and non-ferrous castings for OEMs.',
  path: '/about',
});

const facility = [
  { m: media.furnace, l: 'Induction melting, 350 kW Electrotherm with twin crucibles' },
  { m: media.moulding, l: 'Machine moulding, Darpa 450-CD 920' },
  { m: media.blasting, l: 'Tumbler shot blasting' },
  { m: media.machineShop, l: 'CNC machine shop' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Minhas Metals"
        title={<>A foundry built for the <span className="accent-text">repeat order.</span></>}
        lead="Since 2018 we have poured grey iron, SG iron, mild and cast steel, brass and aluminium components at Dera Bassi, Punjab, for OEMs in earthmoving, agriculture, automotive and general engineering."
        crumbs={[{ name: 'About', path: '/about' }]}
        image={media.floor}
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
            <h2 className="xh2" data-r>Melt to machined, under one roof.</h2>
            <p>Melting, moulding, blasting, testing and machining all sit inside one boundary wall. A part never leaves our control between the furnace and the dispatch bay.</p>
            <p>Every heat is checked on the spectrometer before the ladle moves. That is why the hundredth casting off a pattern matches the first in chemistry, in hardness and in finish.</p>
            <ul className="inhouse-list">
              {['Melting', 'Moulding', 'Heat treatment', 'Shot blasting', 'Testing', 'Machining', 'Laser cutting'].map((s) => (
                <li key={s}><span>{s}</span><span className="label">In-house</span></li>
              ))}
            </ul>
          </div>
          <div data-reveal="clip"><Media src={media.furnace.src} alt={media.furnace.alt} label="Melting shop" ratio="4 / 5" /></div>
        </div>
      </section>
      <Capacity />
      <section className="section" data-theme="light">
        <div className="container">
          <div className="section-head">
            <p className="label">The facility</p>
            <h2 className="xh2" data-r>30,000 square feet at Dera Bassi.</h2>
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
      <QualityBlock
        id="lab"
        eyebrow="Quality lab"
        title="Every heat verified in-house."
        body="Every heat is checked on the spectrometer before the ladle moves. If the chemistry is out, it is corrected in the furnace, never after the pour."
      />
      <ClosingCta />
    </>
  );
}
