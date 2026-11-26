'use client';
import { useEffect, useRef } from 'react';

export function FitWordmark() {
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const b = box.current;
    const t = text.current;
    if (!b || !t) return;
    const fit = () => {
      t.style.fontSize = '100px';
      const w = t.getBoundingClientRect().width;
      if (w > 0) t.style.fontSize = `${(100 * b.clientWidth * 0.985) / w}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(b);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} className="wm-box" aria-hidden="true">
      <p ref={text} className="footer-wordmark">Minhas<span> Metals</span></p>
    </div>
  );
}
