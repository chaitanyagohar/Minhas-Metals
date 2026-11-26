'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { site } from '@/content/site';

export interface Stat {
  v: number;
  unit: string;
  label: string;
  note: string;
}

export const capacityStats: Stat[] = [
  { v: site.facts.castingTonsPerMonth, unit: 'tons', label: 'Casting per month', note: 'Grey iron, SG iron, steel and aluminium poured every month.' },
  { v: site.facts.fabricationTonsPerMonth, unit: 'tons', label: 'Fabrication per month', note: 'Laser-cut and fabricated work alongside our castings.' },
  { v: site.facts.maxPieceKg, unit: 'kg', label: 'Largest single piece', note: 'Single-piece castings on our hand moulding floor.' },
  { v: Number(site.facts.facilitySqFt.replace(/,/g, '')), unit: 'sq ft', label: 'Facility at Dera Bassi', note: 'Melting, moulding, testing and machining under one roof.' },
];

const fmt = (n: number) => Math.round(n).toLocaleString('en-IN');

export function StatRows({ stats = capacityStats }: { stats?: Stat[] }) {
  const root = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !document.documentElement.classList.contains('motion')) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>('[data-count]').forEach((node) => {
        const target = Number(node.dataset.count);
        const obj = { v: 0 };
        node.textContent = fmt(0);
        ScrollTrigger.create({
          trigger: node,
          start: 'top 90%',
          once: true,
          onEnter: () => gsap.to(obj, { v: target, duration: 2.2, ease: 'power3.out', onUpdate: () => { node.textContent = fmt(obj.v); } }),
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <ul ref={root} className="srows">
      {stats.map((s) => (
        <li key={s.label} className="srow" data-r>
          <p className="srow-num">
            <span className="sr-only">{fmt(s.v)} {s.unit}</span>
            <span data-count={s.v} aria-hidden="true">{fmt(s.v)}</span>
            <small aria-hidden="true">{s.unit}</small>
          </p>
          <div className="srow-meta">
            <p className="label">{s.label}</p>
            <p>{s.note}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
