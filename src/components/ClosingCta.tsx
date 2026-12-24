import { rfqReturns, rfqSteps } from '@/content/capabilities';
import { whatsappHref } from '@/content/site';
import { Btn } from './Btn';

export function ClosingCta() {
  return (
    <section className="xcta" data-theme="dark" data-st="- - hide none" aria-labelledby="cta-title">
      <span id="cta-anchor" className="cta-anchor" aria-hidden="true" />
      <div className="container xcta-wrap front">
        <div className="xcta-main" data-r>
          <p className="label">Enquiries</p>
          <h2 id="cta-title" className="xcta-title">Discuss your casting<br /><span>requirement.</span></h2>
          <p className="xcta-copy">{rfqReturns}</p>
          <div className="hero-actions">
            <Btn href="/contact" className="mag">Request a quotation</Btn>
            <Btn href={whatsappHref} variant="light" icon="↗" external className="mag">Enquire on WhatsApp</Btn>
          </div>
        </div>
        <ol className="xcta-row" data-r>
          {rfqSteps.map((s, i) => (
            <li key={s.title}>
              <span className="label">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
