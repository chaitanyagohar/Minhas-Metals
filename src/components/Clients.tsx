import { clients } from '@/content/clients';
import { Eyebrow } from './Spec';

export function Clients() {
  return (
    <section className="section section-tight" aria-labelledby="clients-title">
      <div className="container">
        <div className="head head-center" data-r>
          <Eyebrow>Customers</Eyebrow>
          <h2 id="clients-title" className="h3">Trusted by contractors and OEMs across India.</h2>
        </div>
        <ul className="logos" data-r>
          {clients.map((c) => (
            <li key={c.file}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.src} alt={c.name} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
