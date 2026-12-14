'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const capable = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = ref.current;
    if (!el || !capable()) return;
    const html = document.documentElement;
    html.classList.add('has-cursor');
    gsap.set(el, { x: -100, y: -100 });
    const xTo = gsap.quickTo(el, 'x', { duration: 0.25, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.25, ease: 'power3' });
    const move = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t || typeof t.closest !== 'function') return;
      el.classList.toggle('on-orange', !!t.closest('[data-theme="orange"], .btn-primary, .curtain, .side-tab'));
      const c = t.closest<HTMLElement>('[data-cursor]');
      if (c) {
        if (label.current) label.current.textContent = c.dataset.cursor ?? '';
        el.classList.add('big');
      } else {
        el.classList.remove('big');
      }
    };
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      html.classList.remove('has-cursor');
    };
  }, []);

  useEffect(() => {
    if (!capable()) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('.mag'));
    const offs = els.map((b) => {
      const mv = (e: MouseEvent) => {
        const r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.4, ease: 'power3' });
      };
      const lv = () => gsap.to(b, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,0.4)' });
      b.addEventListener('mousemove', mv);
      b.addEventListener('mouseleave', lv);
      return () => {
        b.removeEventListener('mousemove', mv);
        b.removeEventListener('mouseleave', lv);
        gsap.set(b, { x: 0, y: 0 });
      };
    });
    return () => offs.forEach((f) => f());
  }, [pathname]);

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span ref={label}>View</span>
    </div>
  );
}
