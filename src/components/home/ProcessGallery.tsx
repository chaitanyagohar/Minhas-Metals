import Image from 'next/image';
import { media, type MediaItem } from '@/content/media';

const steps: { img: MediaItem; step: string; title: string; body: string }[] = [
  { img: media.furnace, step: 'Melt', title: 'Induction melting', body: 'Electrotherm induction furnace for ferrous and non-ferrous metals, with spectro analysis of every heat before pouring.' },
  { img: media.sandMould, step: 'Mould', title: 'Moulding and pouring', body: 'Machine moulding line fed by an automatic sand plant for series production, and hand moulding for heavy single-piece castings.' },
  { img: media.cnc, step: 'Finish', title: 'Blasting and machining', body: 'Tumbler-type shot blasting and fettling, followed by CNC machining to drawing tolerances where specified.' },
  { img: media.lab, step: 'Inspect', title: 'Inspection and testing', body: 'Brinell hardness testing and microstructure examination in our metallurgical laboratory before dispatch.' },
];

export function ProcessGallery() {
  return (
    <section className="pgrid" data-theme="light" data-st="- - hide none" aria-labelledby="pgal-title">
      <div className="container front">
        <p className="label">Manufacturing process</p>
        <h2 id="pgal-title" className="xh2">Casting process, from melting to dispatch.</h2>
        <ol className="pgrid-list">
          {steps.map((s, i) => (
            <li key={s.step} data-r>
              <div className="pgrid-img">
                <Image src={s.img.src} alt={s.img.alt} fill sizes="(min-width: 900px) 25vw, 100vw" style={{ objectFit: 'cover' }} />
              </div>
              <p className="label">{String(i + 1).padStart(2, '0')} · {s.step}</p>
              <h3>{s.title}</h3>
              <p className="pgrid-p">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
