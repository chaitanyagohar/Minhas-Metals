import { pageMetadata } from '@/lib/seo';
import { infrastructure, tolerance } from '@/content/capabilities';
import { media } from '@/content/media';
import { CapabilitiesHero } from '@/components/PageHero';
import { GradesTable } from '@/components/GradesTable';
import { Media } from '@/components/Media';
import { QualityBlock } from '@/components/QualityBlock';
import { ClosingCta } from '@/components/ClosingCta';

export const metadata = pageMetadata({
  title: 'Foundry Capabilities: Grades, Tolerances and Infrastructure',
  description: 'Induction melting, machine and hand moulding to 450 kg, shot blasting, CNC machining and 6 kW laser cutting. Grey iron, SG iron, steel, aluminium and brass.',
  path: '/capabilities',
});

export default function CapabilitiesPage() {
  return (
    <>
      <CapabilitiesHero
        eyebrow="Capabilities"
        title={<>Foundry, machining and <span className="accent-text">testing facilities.</span></>}
        lead="Our infrastructure covers induction melting, machine and hand moulding, shot blasting, CNC machining, laser and plasma cutting, and metallurgical testing."
        crumbs={[{ name: 'Capabilities', path: '/capabilities' }]}
      />
      <section className="section" data-theme="light" aria-labelledby="infra-title">
        <div className="container">
          <div className="section-head split">
            <div>
              <p className="label">Infrastructure</p>
              <h2 id="infra-title" className="xh2" data-r>Plant and equipment.</h2>
            </div>
            <p className="lead" data-r>Equipment for series production of machine-moulded castings and for hand-moulded single-piece castings of up to 450 kg.</p>
          </div>
          <dl className="spec-list">
            {infrastructure.map((i) => (
              <div key={i.name} data-reveal><dt>{i.name}</dt><dd>{i.spec}{i.upcoming && <span className="soon">Coming soon</span>}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section section-alt" data-theme="light" aria-labelledby="grades-title">
        <div className="container">
          <div className="section-head split">
            <div>
              <p className="label">Metals and grades</p>
              <h2 id="grades-title" className="xh2" data-r>Ferrous and non-ferrous casting grades.</h2>
            </div>
            <p className="lead" data-r>Other grades are supplied against customer drawings. General casting tolerance: {tolerance.range} to {tolerance.standard}.</p>
          </div>
          <GradesTable />
        </div>
      </section>
      <section className="section" data-theme="light" aria-labelledby="finish-title">
        <div className="container split-block">
          <div className="prose">
            <p className="label">Finishing and fabrication</p>
            <h2 id="finish-title" className="xh2" data-r>Fettling, shot blasting and CNC machining.</h2>
            <p>All castings are fettled and shot-blasted before dispatch. Components are supplied as cast or fully machined on our CNC turning centre, as specified by the customer.</p>
            <p>A 6 kW fibre laser and plasma cutting machine are used for support plates, brackets and fabricated components.</p>
          </div>
          <div data-reveal="clip"><Media src={media.cnc.src} alt={media.cnc.alt} label="CNC turning centre" ratio="4 / 3" /></div>
        </div>
      </section>
      <QualityBlock
        id="quality"
        eyebrow="Quality assurance"
        title="In-house metallurgical laboratory."
        body="Our laboratory is equipped for spectro analysis, microstructure examination, Brinell hardness testing and sand testing. Only castings that conform to the specified grade are released for dispatch."
      />
      <ClosingCta />
    </>
  );
}
