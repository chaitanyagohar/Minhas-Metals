const reasons = [
  { title: 'Under one roof', body: 'Melting, moulding, shot blasting, machining and testing are carried out in-house, giving OEMs one supplier from raw casting to finished component.' },
  { title: 'In-house testing', body: 'Spectro analysis, microstructure examination, Brinell hardness testing and sand testing are available on site for every batch.' },
  { title: 'Castings to customer drawing', body: 'Components are developed to the customer’s drawing, material grade and annual volume, with tooling cost and lead time stated separately in the quotation.' },
];

export function WhyUs() {
  return (
    <section className="why why-calm" data-theme="light" data-st="- - hide none" aria-labelledby="why-title">
      <div className="container front">
        <div className="why-head">
          <div>
            <p className="label">Why Minhas Metals</p>
            <h2 id="why-title" className="xh2">A single source for cast and machined components.</h2>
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
