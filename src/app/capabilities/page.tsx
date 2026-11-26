import { pageMetadata } from '@/lib/seo';
import { infrastructure, tolerance } from '@/content/capabilities';
import { media } from '@/content/media';
import { PageHero } from '@/components/PageHero';
import { GradesTable } from '@/components/GradesTable';
import { Media } from '@/components/Media';
import { Capacity } from '@/components/Capacity';
import { QualityBlock } from '@/components/QualityBlock';
import { ClosingCta } from '@/components/ClosingCta';

export const metadata = pageMetadata({
  title: 'Foundry Capabilities: Grades, Tolerances and Infrastructure',
  description: 'Induction melting, machine and hand moulding to 450 kg, in-house heat treatment, CNC machining and 6 kW laser cutting. Grey iron, SG iron, steel and aluminium.',
  path: '/capabilities',
});

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title={<>From melt to <span className="accent-text">machined.</span></>}
        lead="Induction melting, machine and hand moulding, in-house heat treatment, shot blasting, CNC machining and 6 kW fibre laser cutting, all inside one boundary wall at Dera Bassi, Punjab."
        crumbs={[{ name: 'Capabilities', path: '/capabilities' }]}
        image={media.cnc}
      />
      <section className="section" data-theme="light" aria-labelledby="infra-title">
        <div className="container">
          <div className="section-head split">
            <div>
              <p className="label">Infrastructure</p>
              <h2 id="infra-title" className="xh2" data-r>The plant behind every casting.</h2>
            </div>
            <p className="lead" data-r>The machine moulding line and automatic sand plant give steady output on repeat orders, while the hand moulding floor takes single pieces up to 450 kg.</p>
          </div>
          <dl className="spec-list">
            {infrastructure.map((i) => (
              <div key={i.name} data-reveal><dt>{i.name}</dt><dd>{i.spec}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section section-alt" data-theme="light" aria-labelledby="grades-title">
        <div className="container">
          <div className="section-head split">
            <div>
              <p className="label">Metals and grades</p>
              <h2 id="grades-title" className="xh2" data-r>Poured to your grade and standard.</h2>
            </div>
            <p className="lead" data-r>Other grades are poured to order against a drawing. General tolerance class {tolerance.range} to {tolerance.standard}.</p>
          </div>
          <GradesTable />
        </div>
      </section>
      <section className="section" data-theme="light" aria-labelledby="finish-title">
        <div className="container split-block">
          <div className="prose">
            <p className="label">Finishing and fabrication</p>
            <h2 id="finish-title" className="xh2" data-r>Shot-blasted, fettled and machined.</h2>
            <p>Castings leave the foundry shot-blasted in our tumbler and fettled, and machined on our CNC turning centre where the drawing calls for it.</p>
            <p>A 6 kW fibre laser cutting machine supports our fabrication work, with capacity of 30 tons a month.</p>
          </div>
          <div data-reveal="clip"><Media src={media.cnc.src} alt={media.cnc.alt} label="CNC turning centre" ratio="4 / 3" /></div>
        </div>
      </section>
      <QualityBlock
        id="quality"
        eyebrow="Quality assurance"
        title="Corrected in the furnace. Never after the pour."
        body="Our metallurgical testing laboratory verifies every heat before it leaves the floor, which is why a rejection on our floor rarely becomes a rejection on yours."
      />
      <Capacity />
      <ClosingCta />
    </>
  );
}
