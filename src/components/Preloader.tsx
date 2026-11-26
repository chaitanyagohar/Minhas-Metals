'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

type ReadyWindow = Window & { __mmReady?: boolean };
type Pt = [number, number];

// Outline of a "peanut": two circles of radius R joined by a smooth waist of half-width w
function peanut(a: Pt, b: Pt, R: number, w: number): string {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const d = Math.hypot(dx, dy);
  const u: Pt = [dx / d, dy / d];
  const p: Pt = [-u[1], u[0]];
  const q = d / 2;
  const m: Pt = [a[0] + dx / 2, a[1] + dy / 2];
  const r = (R * R - q * q - w * w) / (2 * (w - R));
  const h = r + w;
  const nP: Pt = [m[0] + p[0] * h, m[1] + p[1] * h];
  const nM: Pt = [m[0] - p[0] * h, m[1] - p[1] * h];
  const towards = (c: Pt, t: Pt, rad: number): Pt => {
    const l = Math.hypot(t[0] - c[0], t[1] - c[1]);
    return [c[0] + ((t[0] - c[0]) / l) * rad, c[1] + ((t[1] - c[1]) / l) * rad];
  };
  const tAp = towards(a, nP, R);
  const tAm = towards(a, nM, R);
  const tBp = towards(b, nP, R);
  const tBm = towards(b, nM, R);
  const norm = (x: number) => ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  const ang = (c: Pt, t: Pt) => Math.atan2(t[1] - c[1], t[0] - c[0]);
  const arc = (c: Pt, rad: number, from: Pt, to: Pt, through: Pt) => {
    const a1 = ang(c, from);
    const delta = norm(ang(c, to) - a1);
    const dThrough = norm(ang(c, through) - a1);
    const sweep = dThrough < delta ? 1 : 0;
    const span = sweep ? delta : 2 * Math.PI - delta;
    return `A ${rad.toFixed(2)} ${rad.toFixed(2)} 0 ${span > Math.PI ? 1 : 0} ${sweep} ${to[0].toFixed(2)} ${to[1].toFixed(2)}`;
  };
  const farA: Pt = [a[0] - u[0] * R, a[1] - u[1] * R];
  const farB: Pt = [b[0] + u[0] * R, b[1] + u[1] * R];
  const waistM = towards(nM, m, r);
  const waistP = towards(nP, m, r);
  return [
    `M ${tAp[0].toFixed(2)} ${tAp[1].toFixed(2)}`,
    arc(a, R, tAp, tAm, farA),
    arc(nM, r, tAm, tBm, waistM),
    arc(b, R, tBm, tBp, farB),
    arc(nP, r, tBp, tAp, waistP),
    'Z',
  ].join(' ');
}

// Drawn in stacking order: charcoal first, then the two orange shapes on top
const SHAPES = [
  { d: peanut([283, 150], [205, 285], 68, 46), fill: '#3A3B3D' },
  { d: peanut([283, 145], [345, 312], 68, 46), fill: '#F26B21' },
  { d: peanut([428, 145], [490, 312], 68, 46), fill: '#F26B21' },
];

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const w = window as ReadyWindow;
    const ready = () => {
      if (w.__mmReady) return;
      w.__mmReady = true;
      window.dispatchEvent(new Event('mm:ready'));
    };
    const el = root.current;
    const html = document.documentElement;
    if (!el || !html.classList.contains('motion')) {
      ready();
      setDone(true);
      return;
    }
    html.style.overflow = 'hidden';
    const paths = Array.from(el.querySelectorAll<SVGPathElement>('.pl2-shape'));
    const word = el.querySelector('.pl2-word');
    const count = el.querySelector<HTMLElement>('.pl2-count');
    paths.forEach((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
    });
    const c = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        html.style.overflow = '';
        setDone(true);
      },
    });
    tl.to(paths, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.22 }, 0)
      .to(c, { v: 100, duration: 2.1, ease: 'power1.inOut', onUpdate: () => { if (count) count.textContent = String(Math.round(c.v)).padStart(3, '0'); } }, 0)
      .to(paths, { fillOpacity: 1, duration: 0.6, ease: 'power2.out', stagger: 0.12 }, 1.15)
      .fromTo(word, { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: 'power3.out' }, 1.35)
      .add(ready, '+=0.3')
      .to(el, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '<');
    return () => {
      tl.kill();
      html.style.overflow = '';
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className="pl2" aria-hidden="true">
      <svg className="pl2-mark" viewBox="120 60 460 340">
        {SHAPES.map((s, i) => (
          <path key={i} className="pl2-shape" d={s.d} style={{ fill: s.fill }} />
        ))}
      </svg>
      <div className="pl2-word-mask">
        <span className="pl2-word">Minhas <b>Metals</b></span>
      </div>
      <span className="pl2-count">000</span>
    </div>
  );
}
