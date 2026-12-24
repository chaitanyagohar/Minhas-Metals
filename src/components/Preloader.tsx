'use client';
import { useEffect, useRef, useState } from 'react';

type ReadyWindow = Window & { __mmReady?: boolean };

const EXIT_MS = 1000;

/**
 * Opening film: a ladle pours molten orange metal into the empty logo (public/brand/pour-half-*.mp4).
 * "wide" is for computers, "tall" for phones and upright tablets. The first frame shows at once as a picture.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const w = window as ReadyWindow;
    const html = document.documentElement;
    const el = root.current;
    const v = video.current;
    const ready = () => {
      if (w.__mmReady) return;
      w.__mmReady = true;
      html.classList.add('mm-ready');
      window.dispatchEvent(new Event('mm:ready'));
    };
    if (!el || !v || !html.classList.contains('motion')) {
      ready();
      setDone(true);
      return;
    }

    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    let leaving = false;
    html.style.overflow = 'hidden';

    const leave = () => {
      if (leaving) return;
      leaving = true;
      ready();
      el.classList.add('is-leaving');
      later(() => {
        html.style.overflow = '';
        setDone(true);
      }, EXIT_MS);
    };
    // The film cannot play (battery saver, slow connection): show the finished logo briefly instead
    const still = () => {
      if (leaving || el.classList.contains('is-still')) return;
      el.classList.add('is-still');
      later(leave, 1100);
    };

    const onEnded = () => later(leave, 250);
    // once the film runs, the still picture behind it is not needed and must not show at its edges
    const onTime = () => { if (v.currentTime > 0.05) el.classList.add('is-playing'); };
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('ended', onEnded);
    v.addEventListener('error', still);
    later(() => { if (v.currentTime < 0.05) still(); }, 4000);
    later(leave, 11000);

    v.muted = true;
    v.src = window.matchMedia('(max-aspect-ratio: 17/20)').matches ? '/brand/pour-half-tall.mp4' : '/brand/pour-half-wide.mp4';
    v.play().catch((e: DOMException) => { if (e.name !== 'AbortError') still(); });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('ended', onEnded);
      v.removeEventListener('error', still);
      html.style.overflow = '';
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className="pour" aria-hidden="true">
      <video ref={video} muted playsInline preload="auto" disablePictureInPicture tabIndex={-1} />
    </div>
  );
}
