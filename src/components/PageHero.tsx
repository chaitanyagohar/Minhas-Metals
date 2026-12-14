import Image from 'next/image';
import type { ReactNode } from 'react';
import { Breadcrumbs } from './Breadcrumbs';
import type { MediaItem } from '@/content/media';

interface Props {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  crumbs: { name: string; path: string }[];
  image?: MediaItem;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, lead, crumbs, image, children }: Props) {
  return (
    <section className="phero">
      <div className={`container phero-grid${image ? '' : ' phero-solo'}`}>
        <div className="phero-copy">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="phero-title">{title}</h1>
          <p className="phero-lead">{lead}</p>
          {children}
        </div>
        {image && (
          <div className="phero-media">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 960px) 40vw, 100vw" style={{ objectFit: 'cover' }} />
          </div>
        )}
      </div>
    </section>
  );
}
