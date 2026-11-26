'use client';
import Image from 'next/image';
import { useEffect, useRef, type KeyboardEvent } from 'react';
import gsap from 'gsap';
import { media, type MediaItem } from '@/content/media';

const steps: { img: MediaItem; step: string; title: string; body: string }[] = [
  { img: media.furnace, step: 'Melt', title: 'Melted by induction', body: 'A 350 kW Electrotherm induction furnace with twin crucibles of 500 kg and 300 kg.' },
  { img: media.floor, step: 'Sand', title: 'Sand plant and moulding line', body: 'An automatic sand plant with a 100-ton hopper feeds the moulding line for steady output on repeat orders.' },
  { img: media.sandMould, step: 'Mould', title: 'Moulds assembled with cores', body: 'Machine moulding for repeat parts, and a hand moulding floor for single pieces up to 450 kg.' },
  { img: media.pouring, step: 'Pour', title: 'Poured after the heat is checked', body: 'Every heat is checked on the spectrometer before the ladle moves, then poured into the moulds.' },
  { img: media.blasting, step: 'Blast', title: 'Shot-blasted and fettled', body: 'Castings leave the foundry shot-blasted in our tumbler and fettled.' },
  { img: media.cnc, step: 'Machine', title: 'Machined to drawing', body: 'Our CNC turning centre finishes castings where the drawing calls for it.' },
  { img: media.machineShop, step: 'Dispatch', title: 'Ready for dispatch', body: 'Finished parts leave from the same boundary wall they were poured in.' },
];

export function ProcessGallery() {
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const s = useRef({ x: 0, tx: 0, drag: false, sx: 0, st: 0, lx: 0, vel: 0 });

  useEffect(() => {
    const view = viewRef.current;
    const track = trackRef.current;
    if (!view || !track) return;
    const st = s.current;
    const min = () => Math.min(0, view.clientWidth - track.scrollWidth);
    const down = (e: PointerEvent) => {
      st.drag = true; st.sx = e.clientX; st.st = st.tx; st.lx = e.clientX; st.vel = 0;
      view.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!st.drag) return;
      st.tx = st.st + (e.clientX - st.sx);
      st.vel = e.clientX - st.lx;
      st.lx = e.clientX;
    };
    const up = () => {
      if (!st.drag) return;
      st.drag = false;
      st.tx += st.vel * 14;
    };
    const inners = track.querySelectorAll<HTMLElement>('.gimg-in');
    const tick = () => {
      if (!st.drag) st.tx = Math.max(min(), Math.min(0, st.tx));
      st.x += (st.tx - st.x) * 0.12;
      track.style.transform = `translate3d(${st.x.toFixed(2)}px,0,0)`;
      const sk = Math.max(-6, Math.min(6, (st.tx - st.x) * 0.02));
      inners.forEach((el) => { el.style.transform = `translateX(${(st.x * 0.05).toFixed(2)}px) skewX(${sk.toFixed(2)}deg)`; });
    };
    view.addEventListener('pointerdown', down);
    view.addEventListener('pointermove', move);
    view.addEventListener('pointerup', up);
    view.addEventListener('pointercancel', up);
    gsap.ticker.add(tick);
    return () => {
      view.removeEventListener('pointerdown', down);
      view.removeEventListener('pointermove', move);
      view.removeEventListener('pointerup', up);
      view.removeEventListener('pointercancel', up);
      gsap.ticker.remove(tick);
    };
  }, []);

  const shift = (dir: number) => {
    const card = trackRef.current?.children[0] as HTMLElement | undefined;
    s.current.tx += dir * ((card?.getBoundingClientRect().width ?? 300) + 24);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') shift(-1);
    if (e.key === 'ArrowLeft') shift(1);
  };

  return (
    <section className="pgal" data-theme="light" data-st="- - hide none" aria-labelledby="pgal-title">
      <div className="container pgal-head front">
        <div>
          <p className="label">Melt to machined</p>
          <h2 id="pgal-title" className="xh2">One boundary wall. Furnace to dispatch bay.</h2>
        </div>
        <div className="gbtns">
          <button type="button" className="gbtn" aria-label="Previous step" onClick={() => shift(1)}>←</button>
          <button type="button" className="gbtn" aria-label="Next step" onClick={() => shift(-1)}>→</button>
        </div>
      </div>
      <div ref={viewRef} className="gview front" data-cursor="Drag" tabIndex={0} role="region" aria-label="How a casting is made. Drag, or use the arrow keys." onKeyDown={onKey}>
        <div ref={trackRef} className="gtrack">
          {steps.map((c, i) => (
            <article key={c.step} className="gcard">
              <div className="gimg">
                <div className="gimg-in">
                  <Image src={c.img.src} alt={c.img.alt} fill sizes="(min-width: 900px) 32vw, 82vw" style={{ objectFit: 'cover' }} draggable={false} />
                </div>
              </div>
              <p className="label gcard-n">{String(i + 1).padStart(2, '0')} · {c.step}</p>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
