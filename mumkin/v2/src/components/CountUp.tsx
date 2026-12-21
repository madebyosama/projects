'use client';
import { useEffect, useRef, useState } from 'react';

// Counts up to `to` the first time its section scrolls into view (all numbers in a section start together). The server renders the real number, so it reads right without JS;
// reduced motion keeps it still.
export default function CountUp({ to, from = 0, plus = false }: { to: number; from?: number; plus?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 1800;
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / dur), ease = 1 - Math.pow(1 - k, 3);
        setN(Math.round(from + (to - from) * ease));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      setN(from); raf = requestAnimationFrame(tick);
    }, { threshold: 0.35 });
    io.observe(el.closest('section') ?? el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, from]);
  return <b ref={ref}>{n}{plus && '+'}</b>;
}
