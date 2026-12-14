import Image from 'next/image';
import type { ReactNode } from 'react';
import { Breadcrumbs } from './Breadcrumbs';
import type { MediaItem } from '@/content/media';
import { site } from '@/content/site';
import { Btn } from './Btn';

interface Props {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  crumbs: { name: string; path: string }[];
  image?: MediaItem;
  children?: ReactNode;
  actions?: boolean;
}

export function PageHero({ eyebrow, title, lead, crumbs, image, children, actions = false }: Props) {
  return (
    <section className="phero" data-theme="dark">
      {image && (
        <div className="phero-bg" aria-hidden="true">
          <Image src={image.src} alt="" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
          <div className="phero-shade" />
        </div>
      )}
      <div className="container phero-in front">
        <Breadcrumbs items={crumbs} />
        <div className="phero-copy">
          <p className="label">{eyebrow}</p>
          <h1 className="phero-title">{title}</h1>
          <p className="phero-lead">{lead}</p>
          {actions && (
            <div className="hero-actions phero-actions">
              <Btn href="/contact" className="mag">Request a quote</Btn>
              <Btn href={site.catalogueHref} variant="light" icon="↓" download className="mag">Download catalogue</Btn>
            </div>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
