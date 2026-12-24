import { history, SHOW_HISTORY } from '@/content/history';

export function History() {
  if (!SHOW_HISTORY) return null;
  return (
    <section className="hist" data-theme="dark" aria-labelledby="hist-title">
      <div className="container">
        <div className="hist-head" data-r>
          <p className="label">Our history</p>
          <h2 id="hist-title" className="xh2">Serving industry since 2011.</h2>
        </div>
        <ol className="hist-line">
          {history.map((m, i) => (
            <li key={`${m.year}-${i}`} className={m.pending ? 'is-pending' : undefined} data-r>
              <p className="hist-year">{m.year}</p>
              <h3>{m.title}</h3>
              <p>{m.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
