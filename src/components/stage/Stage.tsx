'use client';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setStage, stage } from '@/lib/stage';

const StageCanvas = dynamic(() => import('./StageCanvas'), { ssr: false });

type ReadyWindow = Window & { __mmReady?: boolean };

const callouts: Record<string, { dx: number; dy: number; text: string; left?: boolean }[]> = {
  b: [
    { dx: -0.85, dy: 0.35, text: 'Flange face', left: true },
    { dx: 0.7, dy: 0.3, text: 'Bolt circle' },
    { dx: 0.2, dy: -0.55, text: 'Hub neck' },
  ],
  c: [
    { dx: 0.1, dy: -0.5, text: 'Spectro · chemistry' },
    { dx: 0.15, dy: 0.05, text: 'Microstructure · grain' },
    { dx: -0.6, dy: 0.4, text: 'Brinell · hardness', left: true },
  ],
  d: [
    { dx: 0.8, dy: -0.4, text: 'CT11–CT13 · ISO 8062-3' },
    { dx: -0.8, dy: 0.1, text: 'Machined to drawing', left: true },
    { dx: 0.5, dy: 0.55, text: 'CNC turning centre' },
  ],
};

const posOf = (spec: string) => spec.split(' ')[2] ?? 'hide';

export function Stage() {
  const pathname = usePathname();
  const [armed, setArmed] = useState(false);
  const wanted = useRef(false);

  // Load the 3D engine only when a 3D section is near, and only after the loader is gone
  const doArm = useCallback(() => {
    const go = () => setArmed(true);
    if ('requestIdleCallback' in window) window.requestIdleCallback(go, { timeout: 600 });
    else setTimeout(go, 200);
  }, []);
  const requestArm = useCallback(() => {
    wanted.current = true;
    if (stage.ready) doArm();
  }, [doArm]);

  useEffect(() => {
    const onReady = () => {
      stage.ready = true;
      if (wanted.current) doArm();
      stage.onTarget?.();
    };
    const onMove = (e: MouseEvent) => {
      stage.px = e.clientX / window.innerWidth - 0.5;
      stage.py = e.clientY / window.innerHeight - 0.5;
    };
    if ((window as ReadyWindow).__mmReady) onReady();
    window.addEventListener('mm:ready', onReady);
    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mm:ready', onReady);
      window.removeEventListener('mousemove', onMove);
    };
  }, [doArm]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const secs = Array.from(document.querySelectorAll<HTMLElement>('[data-st]'));
    const line = window.innerHeight * 0.55;
    const active = secs.find((s) => {
      const r = s.getBoundingClientRect();
      return r.top <= line && r.bottom > line;
    });
    const initial = active?.dataset.st ?? '- - hide none';
    setStage(initial);
    if (posOf(initial) !== 'hide') requestArm();

    const triggers = secs.flatMap((sec) => {
      const spec = sec.dataset.st ?? '- - hide none';
      const list = [
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (s) => {
            if (s.isActive) setStage(spec);
          },
        }),
      ];
      if (posOf(spec) !== 'hide') {
        list.push(ScrollTrigger.create({ trigger: sec, start: 'top 250%', once: true, onEnter: requestArm }));
      }
      return list;
    });
    return () => triggers.forEach((t) => t.kill());
  }, [pathname, requestArm]);

  return (
    <>
      {armed && <StageCanvas />}
      <div className="hud" id="stage-hud" aria-hidden="true">
        {Object.entries(callouts).map(([g, list]) => (
          <div key={g} className="hud-g" data-g={g}>
            {list.map((c) => (
              <div key={c.text} className={`co${c.left ? ' l' : ''}`} style={{ '--dx': c.dx, '--dy': c.dy } as CSSProperties}>
                <i className="dot" />
                <span className="ln" />
                <span className="tx">{c.text}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
