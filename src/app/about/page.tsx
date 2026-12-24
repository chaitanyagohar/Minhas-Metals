import { pageMetadata } from '@/lib/seo';
import { media } from '@/content/media';
import { AboutHero } from '@/components/PageHero';
import { History } from '@/components/History';
import { Media } from '@/components/Media';
import { Clients } from '@/components/Clients';
import { materialsText, site } from '@/content/site';
import { ClosingCta } from '@/components/ClosingCta';

export const metadata = pageMetadata({
  title: 'About Us: Precision Sand-Casting Foundry Since 2011',
  description: 'Minhas Metals is a precision sand-casting foundry at Dera Bassi, Punjab, founded in 2011, manufacturing ferrous and non-ferrous castings for OEMs.',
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
      <AboutHero
        eyebrow="About Minhas Metals"
        title={<>Castings and wear parts for <span className="accent-text">Indian industry.</span></>}
        lead={`Founded in ${site.founded}, ${site.legalName} manufactures ferrous and non-ferrous sand castings in ${materialsText} at its works in Dera Bassi, Punjab.`}
        crumbs={[{ name: 'About', path: '/about' }]}
      />
      <section className="section" data-theme="light">
        <div className="container split-block">
          <div className="prose">
            <p className="label">Company profile</p>
            <h2 className="xh2" data-r>Supplier of castings to original equipment manufacturers.</h2>
            <p>Minhas Metals supplies wear parts, housings, brake components and engineered castings to OEMs and contractors in the earthmoving, automotive, agriculture, industrial and railway sectors. The majority of our production is regular supply against customer schedules.</p>
            <p>All castings are manufactured to the customer’s drawing and material grade. Our range covers grey iron to IS 210, SG iron to IS 1865, carbon and alloy steels, aluminium alloys and brass.</p>
          </div>
          <div data-reveal="clip"><Media src={media.sandMould.src} alt={media.sandMould.alt} label="Sand mould" ratio="4 / 5" /></div>
        </div>
      </section>
      <section className="section section-alt" data-theme="light">
        <div className="container split-block reverse">
          <div className="prose">
            <p className="label">Manufacturing facility</p>
            <h2 className="xh2" data-r>In-house facilities from melting to machining.</h2>
            <p>The works at Dera Bassi houses induction melting furnaces, a machine moulding line with an automatic sand plant, a hand moulding floor, shot blasting, a CNC machine shop, and laser and plasma cutting.</p>
            <p>A metallurgical laboratory on the same premises tests chemistry, microstructure, hardness and moulding sand, so that every batch conforms to the approved sample.</p>
            <ul className="inhouse-list">
              {['Melting', 'Moulding', 'Shot blasting', 'Testing', 'Machining', 'Laser and plasma cutting', 'Heat treatment'].map((s) => (
                <li key={s}><span>{s}</span><span className="label">{s === 'Heat treatment' ? 'Coming soon' : 'In-house'}</span></li>
              ))}
            </ul>
          </div>
          <div data-reveal="clip"><Media src={media.furnace.src} alt={media.furnace.alt} label="Melting shop" ratio="4 / 5" /></div>
        </div>
      </section>
      <History />
      <section className="section" data-theme="light">
        <div className="container">
          <div className="section-head">
            <p className="label">Infrastructure</p>
            <h2 className="xh2" data-r>Manufacturing facility at Dera Bassi, Punjab.</h2>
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
