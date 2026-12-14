const reasons = [
  { title: 'One roof', body: 'Melting, moulding, blasting, testing and machining at our own works. Your part never leaves our control.' },
  { title: 'Every heat checked', body: 'Spectro analysis before the pour. If the chemistry is out, it is corrected in the furnace, never after.' },
  { title: 'Clear quotes', body: 'Send a drawing, grade, volume and target price. Your quotation shows tooling cost and lead time separately.' },
];

export function WhyUs() {
  return (
    <section className="why why-calm" data-theme="light" data-st="- - hide none" aria-labelledby="why-title">
      <div className="container front">
        <div className="why-head">
          <div>
            <p className="label">Why OEMs work with us</p>
            <h2 id="why-title" className="xh2">Built for the repeat order.</h2>
          </div>
        </div>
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
