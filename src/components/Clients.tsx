import { clients } from '@/content/clients';

export function Clients({ theme = 'light' }: { theme?: 'light' | 'dark' }) {
  return (
    <section className={`clients clients-${theme}`} data-theme={theme} data-st="- - hide none" aria-labelledby="clients-title">
      <div className="container front">
        <div className="clients-head" data-r>
          <p className="label">Customers</p>
          <h2 id="clients-title" className="clients-title">Our customers include leading contractors and OEMs in India.</h2>
        </div>
        <ul className="clients-grid" data-r>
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
