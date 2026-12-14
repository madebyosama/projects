'use client';
import { useEffect, useId, useRef, useState } from 'react';
import Icon from './Icon';

// A sideways-scrolling row. Arrows appear only when the items don't all fit, and switch off at each end.
export default function Carousel({ label, className = '', children }: { label: string; className?: string; children: React.ReactNode }) {
  const id = useId();
  const track = useRef<HTMLDivElement>(null);
  const [can, setCan] = useState({ back: false, fwd: false });

  useEffect(() => {
    const t = track.current!;
    const update = () => {
      const x = Math.abs(t.scrollLeft); // negative in right-to-left layouts
      setCan({ back: x > 4, fwd: x + t.clientWidth < t.scrollWidth - 4 });
    };
    update();
    t.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update); ro.observe(t);
    return () => { t.removeEventListener('scroll', update); ro.disconnect(); };
  }, []);

  const go = (dir: 1 | -1) => {
    const t = track.current!;
    const rtl = getComputedStyle(t).direction === 'rtl' ? -1 : 1;
    t.scrollBy({ left: dir * rtl * t.clientWidth * .85, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  const arrows = can.back || can.fwd;
  return (
    <div className={`carousel ${className}`} role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="track" id={id} ref={track}>{children}</div>
      {arrows && (
        <>
          <button type="button" className="arrow prev" onClick={() => go(-1)} disabled={!can.back} aria-controls={id} aria-label={`Previous: ${label}`}><Icon name="back" /></button>
          <button type="button" className="arrow next" onClick={() => go(1)} disabled={!can.fwd} aria-controls={id} aria-label={`Next: ${label}`}><Icon name="arrow" /></button>
        </>
      )}
    </div>
  );
}
