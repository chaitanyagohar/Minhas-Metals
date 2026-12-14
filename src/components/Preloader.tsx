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

// Exact geometry: identical orange shapes, charcoal shape is a mirror of the first orange one
const R = 66; // circle radius
const W = 56; // waist half-width: fuller waist so the shapes nest along their length
const L = 168; // distance between the two circles of one shape
const TILT = (20 * Math.PI) / 180;
const GAP = 128; // shapes just touch, sharing one outline
const SX = L * Math.sin(TILT);
const SY = L * Math.cos(TILT);
const TOP: Pt = [0, 0];

const SHAPES = [
  { d: peanut(TOP, [-SX, SY], R, W), fill: '#3A3B3D' },
  { d: peanut(TOP, [SX, SY], R, W), fill: '#F26B21' },
  { d: peanut([GAP, 0], [GAP + SX, SY], R, W), fill: '#F26B21' },
];

// Frame calculated from the shapes, so the mark is centred
const PAD = 12;
const minX = -SX - R - PAD;
const maxX = GAP + SX + R + PAD;
const minY = -R - PAD;
const maxY = SY + R + PAD;
const VIEWBOX = `${minX.toFixed(1)} ${minY.toFixed(1)} ${(maxX - minX).toFixed(1)} ${(maxY - minY).toFixed(1)}`;

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const w = window as ReadyWindow;
    const ready = () => {
      if (w.__mmReady) return;
      w.__mmReady = true;
      document.documentElement.classList.add('mm-ready');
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
    setTimeout(() => { html.style.overflow = ''; ready(); setDone(true); }, 6000);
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
      .to(paths, { fill: (_i: number, t: SVGPathElement) => t.dataset.fill ?? '#F26B21', duration: 0.6, ease: 'power2.out', stagger: 0.12 }, 1.15)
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
      <svg className="pl2-mark" viewBox={VIEWBOX}>
        {SHAPES.map((s, i) => (
          <path key={i} className="pl2-shape" d={s.d} data-fill={s.fill} />
        ))}
      </svg>
      <div className="pl2-word-mask">
        <span className="pl2-word">Minhas <b>Metals</b></span>
      </div>
      <span className="pl2-count">000</span>
    </div>
  );
}
