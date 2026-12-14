import Link from 'next/link';
import { services } from '@/content/capabilities';
import { Eyebrow } from '@/components/Spec';

export function Services() {
  return (
    <section className="section section-alt" aria-labelledby="svc-title">
      <div className="container">
        <div className="head" data-r>
          <Eyebrow>What we do</Eyebrow>
          <h2 id="svc-title" className="h2">From the furnace to a finished part.</h2>
        </div>
        <ul className="svc-list">
          {services.map((s) => (
            <li key={s.title} data-r>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>
        <p className="more" data-r><Link href="/capabilities" className="tlink">Machinery, grades and testing <span aria-hidden="true">→</span></Link></p>
      </div>
    </section>
  );
}
