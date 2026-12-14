'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { media } from '@/content/media';
import { materialsText, site, whatsappHref } from '@/content/site';
import { Btn } from '@/components/Btn';

type ReadyWindow = Window & { __mmReady?: boolean };

// The one place the key numbers appear on the home page.
const facts = [
  { v: `${site.facts.castingTonsPerMonth}`, u: 't / month', l: 'Casting capacity' },
  { v: `${site.facts.fabricationTonsPerMonth}`, u: 't / month', l: 'Fabrication' },
  { v: `${site.facts.maxPieceKg}`, u: 'kg', l: 'Largest single piece' },
  { v: site.facts.facilitySqFt, u: 'sq ft', l: 'Facility at Dera Bassi' },
];

export function HeroStage() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !document.documentElement.classList.contains('motion')) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to('.hstage-media', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
    }, el);
    const play = () => {
      ctx.add(() => {
        gsap.fromTo('.ht-word', { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 1.1, ease: 'power4.out', stagger: 0.08, delay: 0.2 });
        gsap.fromTo('.fade', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06, delay: 0.6 });
      });
    };
    if ((window as ReadyWindow).__mmReady) play();
    else window.addEventListener('mm:ready', play, { once: true });
    return () => {
      window.removeEventListener('mm:ready', play);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} className="hstage hstage-v2" data-theme="dark" data-st="sprocket solid hero none" aria-labelledby="hero-title">
      <div className="hstage-bg" aria-hidden="true">
        <div className="hstage-media">
          <Image src={media.hero.src} alt="" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
        </div>
        <div className="hstage-shade" />
      </div>
      <div className="container hstage-main front">
        <div className="hstage-copy">
          <p className="label fade">Precision sand-casting foundry · Dera Bassi, Punjab</p>
          <h1 id="hero-title" className="hstage-h1">
            <span className="ht-line"><span className="ht-word">Stronger parts.</span></span>
            <span className="ht-line o"><span className="ht-word">Longer life.</span></span>
          </h1>
          <p className="hstage-lead fade">Castings in {materialsText}, poured to your drawing and machined in-house for OEMs.</p>
          <div className="hero-actions fade">
            <Btn href="/contact" className="mag">Request a quote</Btn>
            <Btn href={whatsappHref} variant="light" icon="↗" external className="mag">WhatsApp us</Btn>
          </div>
        </div>
        <span id="stage-anchor" className="hero-anchor" aria-hidden="true" />
      </div>
      <div className="container front">
        <dl className="hfacts fade">
          {facts.map((f) => (
            <div key={f.l}>
              <dt className="label">{f.l}</dt>
              <dd><span>{f.v}</span> <small>{f.u}</small></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
