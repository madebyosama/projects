'use client';
import { useEffect, useRef } from 'react';

// Soft dot that trails the mouse and grows over links and buttons (from research/Loved). Fine pointers only, off for reduced motion.
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cur = ref.current;
    if (!cur || !matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      cur.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      cur.classList.add('on');
      cur.classList.toggle('big', !!(e.target as Element).closest?.('a, button, summary, label, select'));
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => cur.classList.remove('on');
    addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className="cur" aria-hidden="true" />;
}
