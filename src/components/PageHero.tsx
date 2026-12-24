import Image from 'next/image';
import type { ReactNode } from 'react';
import { Breadcrumbs } from './Breadcrumbs';
import { media } from '@/content/media';
import { site, whatsappHref } from '@/content/site';

// Every inner page has its own hero layout. They share only the type styles.
interface Copy {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  crumbs: { name: string; path: string }[];
}

/** About: light page, headline and text side by side, one panoramic photo underneath. */
export function AboutHero({ eyebrow, title, lead, crumbs }: Copy) {
  return (
    <section className="ph ph-about" data-theme="light">
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <div className="ph-about-head">
          <div>
            <p className="label">{eyebrow}</p>
            <h1 className="ph-title">{title}</h1>
          </div>
          <p className="ph-lead">{lead}</p>
        </div>
        <div className="ph-about-img">
          <Image src={media.floor.src} alt={media.floor.alt} fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: '50% 42%' }} />
        </div>
      </div>
    </section>
  );
}

/** Capabilities: dark page, copy above four tall process panels. */
export function CapabilitiesHero({ eyebrow, title, lead, crumbs }: Copy) {
  const panels = [
    { m: media.furnace, t: 'Melting', pos: '62% 50%' },
    { m: media.moulding, t: 'Moulding', pos: '50% 60%' },
    { m: media.blasting, t: 'Shot blasting', pos: '28% 50%' },
    { m: media.cnc, t: 'Machining', pos: '48% 50%' },
  ];
  return (
    <section className="ph ph-cap" data-theme="dark">
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <div className="ph-cap-head">
          <p className="label">{eyebrow}</p>
          <h1 className="ph-title">{title}</h1>
          <p className="ph-lead">{lead}</p>
        </div>
      </div>
      <ol className="ph-cap-strip">
        {panels.map((p, i) => (
          <li key={p.t}>
            <Image src={p.m.src} alt={p.m.alt} fill priority sizes="(min-width: 760px) 25vw, 50vw" style={{ objectFit: 'cover', objectPosition: p.pos }} />
            <span className="ph-cap-tag"><b>{String(i + 1).padStart(2, '0')}</b>{p.t}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Products: white page, copy on the left, cut-out castings on the right, industry index along the bottom. */
export function ProductsHero({ eyebrow, title, lead, crumbs, industries }: Copy & { industries: { slug: string; name: string }[] }) {
  return (
    <section className="ph ph-prod" data-theme="light">
      <div className="container ph-prod-grid">
        <div className="ph-prod-copy">
          <Breadcrumbs items={crumbs} />
          <p className="label">{eyebrow}</p>
          <h1 className="ph-title">{title}</h1>
          <p className="ph-lead">{lead}</p>
        </div>
        <div className="ph-prod-art" aria-hidden="true">
          <div className="a"><Image src="/images/parts/chain-sprocket.jpg" alt="" fill priority sizes="(min-width: 900px) 40vw, 80vw" />
            <div className="c"><Image src="/images/parts/gb2.jpg" alt="" fill priority sizes="(min-width: 900px) 20vw, 40vw" /></div>
          </div>
          <div className="b"><Image src="/images/parts/steering-knuckle.jpg" alt="" fill priority sizes="(min-width: 900px) 22vw, 40vw" /></div>
        </div>
      </div>
      <nav className="container ph-prod-nav" aria-label="Industries">
        <ul>
          {industries.map((ind, i) => (
            <li key={ind.slug}><a href={`#${ind.slug}`}><span>{String(i + 1).padStart(2, '0')}</span>{ind.name}<i aria-hidden="true">↓</i></a></li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

/** Contact: orange page, headline on the left, direct contact lines on the right. */
export function ContactHero({ eyebrow, title, lead, crumbs }: Copy) {
  const lines = [
    { k: 'Telephone', v: site.phone.display, href: site.phone.href },
    { k: 'Email', v: site.email, href: `mailto:${site.email}` },
    { k: 'WhatsApp', v: 'Start a conversation', href: whatsappHref, ext: true },
  ];
  return (
    <section className="ph ph-contact" data-theme="orange">
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <div className="ph-contact-grid">
          <div>
            <p className="label">{eyebrow}</p>
            <h1 className="ph-title">{title}</h1>
            <p className="ph-lead">{lead}</p>
          </div>
          <ul className="ph-contact-lines">
            {lines.map((l) => (
              <li key={l.k}>
                <a href={l.href} target={l.ext ? '_blank' : undefined} rel={l.ext ? 'noopener noreferrer' : undefined}>
                  <span>{l.k}</span><strong>{l.v}</strong>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Legal pages: text only. */
export function PlainHero({ eyebrow, title, lead, crumbs }: Copy) {
  return (
    <section className="ph ph-plain" data-theme="light">
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <p className="label">{eyebrow}</p>
        <h1 className="ph-title">{title}</h1>
        <p className="ph-lead">{lead}</p>
      </div>
    </section>
  );
}

