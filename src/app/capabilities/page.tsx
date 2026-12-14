import Image from 'next/image';
import { pageMetadata } from '@/lib/seo';
import { infrastructure, qualityChecks, tolerance } from '@/content/capabilities';
import { media } from '@/content/media';
import { materialsText } from '@/content/site';
import { PageHero } from '@/components/PageHero';
import { GradesTable } from '@/components/GradesTable';
import { Eyebrow } from '@/components/Spec';
import { ClosingCta } from '@/components/ClosingCta';

export const metadata = pageMetadata({
  title: 'Foundry Capabilities: Grades, Tolerances and Infrastructure',
  description: `Induction melting, machine and hand moulding, CNC machining and 6 kW laser cutting. Castings in ${materialsText}.`,
  path: '/capabilities',
});

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title={<>From melt to <span className="accent">machined.</span></>}
        lead="The machinery, grades and quality checks behind every casting we ship."
        crumbs={[{ name: 'Capabilities', path: '/capabilities' }]}
        image={media.furnace}
      />
      <section className="section" aria-labelledby="infra-title">
        <div className="container">
          <div className="head" data-r>
            <Eyebrow>Infrastructure</Eyebrow>
            <h2 id="infra-title" className="h2">Plant and machinery.</h2>
          </div>
          <dl className="spec-list" data-r>
            {infrastructure.map((i) => (
              <div key={i.name}>
                <dt>{i.name}</dt>
                <dd>{i.spec}{i.upcoming && <span className="badge">Coming soon</span>}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="grades-title">
        <div className="container">
          <div className="head" data-r>
            <Eyebrow>Metals and grades</Eyebrow>
            <h2 id="grades-title" className="h2">Poured to your grade and standard.</h2>
            <p className="muted">Other grades are poured to order against a drawing. General tolerance class {tolerance.range} to {tolerance.standard}.</p>
          </div>
          <div data-r><GradesTable /></div>
        </div>
      </section>
      <section id="quality" className="section" aria-labelledby="q-title">
        <div className="container split">
          <figure className="photo" data-r>
            <Image src={media.lab.src} alt={media.lab.alt} fill sizes="(min-width: 900px) 50vw, 100vw" style={{ objectFit: 'cover' }} />
          </figure>
          <div data-r>
            <Eyebrow>Quality assurance</Eyebrow>
            <h2 id="q-title" className="h2">Every heat verified in-house.</h2>
            <ul className="checks">
              {qualityChecks.map((q) => (
                <li key={q.name}>
                  <h3>{q.name}</h3>
                  <p>{q.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
