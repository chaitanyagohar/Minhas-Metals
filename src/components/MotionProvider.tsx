'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const html = document.documentElement;
    const themed = Array.from(document.querySelectorAll<HTMLElement>('main [data-theme], footer[data-theme]'));
    html.dataset.headerTheme = themed[0]?.dataset.theme ?? 'light';
    const ctx = gsap.context(() => {
      themed.forEach((sec) =>
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 40px',
          end: 'bottom 40px',
          onToggle: (s) => {
            if (s.isActive) html.dataset.headerTheme = sec.dataset.theme ?? 'light';
          },
        }),
      );
      if (html.classList.contains('motion')) {
        ScrollTrigger.batch('[data-r], [data-reveal]:not([data-reveal="clip"])', {
          start: 'top 88%',
          once: true,
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08, overwrite: true }),
        });
        gsap.utils.toArray<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
          gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
        });
      }
    });
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(id);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
