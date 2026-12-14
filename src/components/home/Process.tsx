import Image from 'next/image';
import { media, type MediaItem } from '@/content/media';
import { Eyebrow } from '@/components/Spec';

const steps: { img: MediaItem; title: string; body: string }[] = [
  { img: media.moulding, title: 'Mould', body: 'Machine moulding for repeat parts, hand moulding for heavy single pieces.' },
  { img: media.pouring, title: 'Melt and pour', body: 'Induction melting, with the chemistry checked on the spectrometer before the pour.' },
  { img: media.blasting, title: 'Finish', body: 'Shot blasting, fettling and CNC machining where the drawing calls for it.' },
  { img: media.lab, title: 'Inspect and ship', body: 'Hardness and structure checked in our lab before the parts are packed.' },
];

export function Process() {
  return (
    <section className="section section-alt" aria-labelledby="proc-title">
      <div className="container">
        <div className="head" data-r>
          <Eyebrow>How we work</Eyebrow>
          <h2 id="proc-title" className="h2">How a casting is made.</h2>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} data-r>
              <div className="photo photo-43">
                <Image src={s.img.src} alt={s.img.alt} fill sizes="(min-width: 900px) 25vw, 100vw" style={{ objectFit: 'cover' }} />
              </div>
              <div className="step-head"><span className="step-n" aria-hidden="true">{i + 1}</span><h3>{s.title}</h3></div>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
