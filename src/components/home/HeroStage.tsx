'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { media } from '@/content/media';
import { Btn } from '@/components/Btn';

type ReadyWindow = Window & { __mmReady?: boolean };

export function HeroStage() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !document.documentElement.classList.contains('motion')) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to('.hstage-media', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
    }, el);
    const play = () => {
      ctx.add(() => {
        gsap.fromTo('.ht-word', { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 1.4, ease: 'power4.out', stagger: 0.1, delay: 0.5 });
        gsap.fromTo('.fade', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08, delay: 1 });
        gsap.fromTo('.hstage-media', { scale: 1.15 }, { scale: 1, duration: 2.6, ease: 'power3.out' });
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
    <section ref={root} className="hstage" data-theme="dark" data-st="sprocket solid hero none" aria-labelledby="hero-title">
      <div className="hstage-bg" aria-hidden="true">
        <div className="hstage-media">
          <Image src={media.hero.src} alt="" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
        </div>
        <div className="hstage-shade" />
      </div>
      <h1 id="hero-title" className="hstage-title">
        <span className="ht ht-front">
          <span className="ht-line"><span className="ht-word">Stronger</span></span>{' '}
          <span className="ht-line"><span className="ht-word">parts.</span></span>
        </span>
        <span className="ht ht-back">
          <span className="ht-line"><span className="ht-word">Longer</span></span>{' '}
          <span className="ht-line"><span className="ht-word">life.</span></span>
        </span>
        <span id="stage-anchor" className="hero-anchor" aria-hidden="true" />
      </h1>
      <div className="container hstage-foot front">
        <p className="fade">A precision sand-casting foundry pouring grey iron, SG iron, steel and aluminium to your drawing. Melt to machined, under one roof.</p>
        <div className="hero-actions fade">
          <Btn href="/contact" className="mag">Request a quote</Btn>
          <Btn href="/products" variant="light" className="mag">View products</Btn>
        </div>
      </div>
    </section>
  );
}
