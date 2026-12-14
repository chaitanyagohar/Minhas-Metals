import { site } from '@/content/site';

// The four key numbers, once on the page, as a slow ticker under the hero.
const stats = [
  { v: `${site.facts.castingTonsPerMonth} t`, l: 'casting capacity per month' },
  { v: `${site.facts.fabricationTonsPerMonth} t`, l: 'fabrication per month' },
  { v: `${site.facts.maxPieceKg} kg`, l: 'largest single piece' },
  { v: `${site.facts.facilitySqFt} sq ft`, l: 'facility at Dera Bassi' },
];

export function StatsMarquee() {
  const row = (hidden: boolean) => (
    <ul className="smq-row" aria-hidden={hidden || undefined}>
      {stats.map((s) => (
        <li key={s.l}>
          <strong>{s.v}</strong> <span>{s.l}</span>
          <i aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <section className="smq" data-theme="dark" data-st="- - hide none" aria-label="Key figures">
      <div className="smq-track">
        {row(false)}
        {row(true)}
        {row(true)}
      </div>
    </section>
  );
}
