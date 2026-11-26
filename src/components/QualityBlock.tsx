import Image from 'next/image';
import { qualityChecks } from '@/content/capabilities';
import { media, type MediaItem } from '@/content/media';

const thumbs: Record<string, MediaItem> = {
  'Spectro analysis': media.spectro,
  'Microstructure review': media.microscope,
  'Brinell hardness': media.brinell,
};

interface Props {
  id?: string;
  eyebrow: string;
  title: string;
  body: string;
}

export function QualityBlock({ id, eyebrow, title, body }: Props) {
  const headingId = `${id ?? 'quality'}-title`;
  return (
    <section id={id} className="qblock" data-theme="dark" aria-labelledby={headingId}>
      <div className="container qblock-grid front">
        <div data-r>
          <p className="label">{eyebrow}</p>
          <h2 id={headingId} className="xh2">{title}</h2>
          <p className="qblock-body">{body}</p>
        </div>
        <ol className="qblock-list">
          {qualityChecks.map((q, i) => {
            const t = thumbs[q.name];
            return (
              <li key={q.name} data-r>
                <span className="qblock-n">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{q.name}</h3>
                  <p>{q.detail}</p>
                </div>
                {t && (
                  <div className="qblock-thumb">
                    <Image src={t.src} alt={t.alt} fill sizes="160px" style={{ objectFit: 'cover' }} />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
