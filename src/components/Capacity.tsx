import { StatRows } from './StatRows';

export function Capacity({ eyebrow = 'Capacity' }: { eyebrow?: string }) {
  return (
    <section className="cap2" data-theme="dark" data-st="- - hide none" aria-labelledby="cap-title">
      <div className="container front">
        <p className="label">{eyebrow}</p>
        <h2 id="cap-title" className="xh2">Built for the repeat order.</h2>
        <StatRows />
      </div>
    </section>
  );
}
