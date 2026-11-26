'use client';
import { usePathname } from 'next/navigation';
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

export function PageTransition() {
  const pathname = usePathname();
  const prev = useRef(pathname);
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prev.current === pathname) return;
    prev.current = pathname;
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains('motion')) return;
    gsap.fromTo(el, { yPercent: 0 }, { yPercent: -100, duration: 0.9, ease: 'power4.inOut', delay: 0.1 });
  }, [pathname]);

  return (
    <div ref={ref} className="curtain" aria-hidden="true">
      <span>Minhas Metals</span>
    </div>
  );
}
