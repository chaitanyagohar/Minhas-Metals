import { StatRows } from '@/components/StatRows';

const reasons = [
  { title: 'One roof', body: 'Melting, moulding, heat treatment, blasting, testing and machining inside one boundary wall. A part never leaves our control.' },
  { title: 'Every heat checked', body: 'Spectro analysis before the ladle moves. If the chemistry is out, it is corrected in the furnace, never after the pour.' },
  { title: 'Clear quotes', body: 'Send a drawing, grade, volume and target price. Your quotation shows tooling cost and lead time separately.' },
];

export function WhyUs() {
  return (
    <section className="why" data-theme="orange" data-st="- - hide none" aria-labelledby="why-title">
      <div className="container front">
        <p className="label">Why OEMs work with us</p>
        <h2 id="why-title" className="xh2">Built for the repeat order.</h2>
        <StatRows />
        <ol className="why-reasons">
          {reasons.map((r, i) => (
            <li key={r.title} data-r>
              <span className="label">{String(i + 1).padStart(2, '0')}</span>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
