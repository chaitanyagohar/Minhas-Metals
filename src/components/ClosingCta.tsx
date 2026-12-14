import { rfqReturns, rfqSteps } from '@/content/capabilities';
import { whatsappHref } from '@/content/site';
import { Btn } from './Btn';

export function ClosingCta() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container cta-grid">
        <div data-r>
          <p className="eyebrow">Request a quote</p>
          <h2 id="cta-title" className="h2">Send a drawing. <span className="accent">Get a real number.</span></h2>
          <p className="cta-copy">{rfqReturns}</p>
          <div className="acts">
            <Btn href="/contact" icon="→">Send your drawing</Btn>
            <Btn href={whatsappHref} variant="outline-light" external>WhatsApp us</Btn>
          </div>
        </div>
        <ul className="cta-list" data-r>
          {rfqSteps.map((s) => (
            <li key={s.title}>
              <span className="tick" aria-hidden="true">✓</span>
              <div><h3>{s.title}</h3><p>{s.detail}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
