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
    <section ref={root} className="hstage hstage-v2" data-theme="dark" data-st="- - hide none" aria-labelledby="hero-title">
      <div className="hstage-bg" aria-hidden="true">
        <div className="hstage-media">
          <Image src="/images/facility/pour-hero.jpg" alt="" fill priority sizes="(min-width: 900px) 60vw, 100vw" style={{ objectFit: 'cover', objectPosition: '40% 50%' }} />
        </div>
        <div className="hstage-shade" />
      </div>
      <div className="container hstage-main front">
        <div className="hstage-copy">
          <h1 id="hero-title" className="hstage-h1">
            <span className="ht-line"><span className="ht-word">Stronger parts.</span></span>
            <span className="ht-line o"><span className="ht-word">Longer life.</span></span>
          </h1>
          <p className="hstage-lead fade">Manufacturers of ferrous and non-ferrous castings, wear parts and machined components for original equipment manufacturers across India.</p>
          <div className="hero-actions fade">
            <Btn href="/contact" className="mag">Request a quotation</Btn>
            <Btn href="/products" variant="light" className="mag">Explore products</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
