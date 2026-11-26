'use client';
import Image from 'next/image';
import { Fragment, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { media, type MediaItem } from '@/content/media';
import { site } from '@/content/site';
import { tolerance } from '@/content/capabilities';
import { Btn } from '@/components/Btn';

const parts: (string | MediaItem)[] = [
  'We pour',
  media.molten,
  'grey iron, SG iron and steel',
  media.pourCrew,
  'for the machines that',
  media.excavator,
  'move earth, work the land and drive industry.',
];

const facts = [
  { label: 'Established', value: site.founded },
  { label: 'Facility', value: `${site.facts.facilitySqFt} sq ft` },
  { label: 'Casting capacity', value: `${site.facts.castingTonsPerMonth} t / month` },
  { label: 'Fabrication', value: `${site.facts.fabricationTonsPerMonth} t / month` },
  { label: 'Single pieces', value: `Up to ${site.facts.maxPieceKg} kg` },
  { label: 'General tolerance', value: tolerance.range },
];

const inhouse = ['Melting', 'Moulding', 'Heat treatment', 'Shot blasting', 'Testing', 'Machining', 'Laser cutting'];

export function HomeAbout() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !document.documentElement.classList.contains('motion')) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const st = () => ({ trigger: '.statement-text', start: 'top 78%', end: 'bottom 45%', scrub: true });
      gsap.fromTo('.sw', { opacity: 0.14 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: st() });
      gsap.fromTo('.pill', { scale: 0.3 }, { scale: 1, ease: 'none', stagger: 0.3, scrollTrigger: st() });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="habout" data-theme="light" aria-labelledby="about-title">
      <div className="container habout-top front" data-st="- solid about none">
        <div className="st-top">
          <p className="label">About Minhas Metals</p>
          <p className="label label-ink">Est. {site.founded}</p>
        </div>
        <h2 id="about-title" className="sr-only">About Minhas Metals</h2>
        <p className="statement-text">
          {parts.map((p, i) =>
            typeof p === 'string' ? (
              <Fragment key={i}>
                {p.split(' ').map((w, j) => (
                  <Fragment key={j}><span className="sw">{w}</span>{' '}</Fragment>
                ))}
              </Fragment>
            ) : (
              <Fragment key={i}>
                <span className="pill" aria-hidden="true"><Image src={p.src} alt="" fill sizes="180px" style={{ objectFit: 'cover' }} /></span>{' '}
              </Fragment>
            ),
          )}
        </p>
      </div>
      <div className="container habout-body front" data-st="- - hide none">
        <div className="habout-cols">
          <div data-r>
            <p className="label">Who we are</p>
            <p className="habout-p">Minhas Metals is a precision sand-casting foundry at Dera Bassi, Punjab. Since {site.founded} we have poured grey iron, SG iron, mild and cast steel, brass and aluminium components for OEMs in earthmoving, agriculture, automotive and general engineering.</p>
          </div>
          <div data-r>
            <p className="label">How we work</p>
            <p className="habout-p">Melting, moulding, blasting, testing and machining all sit inside one boundary wall. Every heat is checked on the spectrometer before the ladle moves, which is why the hundredth casting off a pattern matches the first.</p>
          </div>
        </div>
        <dl className="habout-facts">
          {facts.map((f) => (
            <div key={f.label} data-r>
              <dt className="label">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="habout-inhouse" data-r>
          <p className="label">All in-house</p>
          <ul>{inhouse.map((x) => <li key={x}>{x}</li>)}</ul>
          <Btn href="/about" variant="ghost">More about us</Btn>
        </div>
      </div>
    </section>
  );
}
