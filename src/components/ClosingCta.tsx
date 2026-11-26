import { rfqReturns, rfqSteps } from '@/content/capabilities';
import { whatsappHref } from '@/content/site';
import { Btn } from './Btn';

export function ClosingCta() {
  return (
    <section className="xcta" data-theme="dark" data-st="sprocket solid cta none" aria-labelledby="cta-title">
      <span id="cta-anchor" className="cta-anchor" aria-hidden="true" />
      <div className="container xcta-wrap front">
        <div className="xcta-main" data-r>
          <p className="label">Request a quote</p>
          <h2 id="cta-title" className="xcta-title">Send a drawing.<br /><span>Get a real number.</span></h2>
          <p className="xcta-copy">{rfqReturns}</p>
          <div className="hero-actions">
            <Btn href="/contact" className="mag">Send your drawing</Btn>
            <Btn href={whatsappHref} variant="light" icon="↗" external className="mag">WhatsApp us</Btn>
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
