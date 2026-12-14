import Image from 'next/image';
import { media, type MediaItem } from '@/content/media';

const steps: { img: MediaItem; step: string; title: string; body: string }[] = [
  { img: media.furnace, step: 'Melt', title: 'Melted by induction', body: 'Electrotherm induction furnace, with the chemistry checked on the spectrometer before every pour.' },
  { img: media.sandMould, step: 'Mould', title: 'Moulded and poured', body: 'Machine moulding for repeat parts, hand moulding for large single pieces.' },
  { img: media.cnc, step: 'Finish', title: 'Blasted and machined', body: 'Shot blasting, fettling and CNC machining to the tolerances on your drawing.' },
  { img: media.lab, step: 'Inspect', title: 'Tested before dispatch', body: 'Hardness and microstructure checked in our lab before parts are packed.' },
];

export function ProcessGallery() {
  return (
    <section className="pgrid" data-theme="light" data-st="- - hide none" aria-labelledby="pgal-title">
      <div className="container front">
        <p className="label">How a casting is made</p>
        <h2 id="pgal-title" className="xh2">From the furnace to the dispatch bay.</h2>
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
