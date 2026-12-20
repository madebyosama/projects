'use client';
import { useEffect, useRef, useState } from 'react';

// A div that flips into place the first time it scrolls into view (styles in motion.css).
export default function FlipIn({ className = '', children }: { className?: string; children: React.ReactNode }) {
  const el = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: .4 });
    io.observe(el.current!);
    return () => io.disconnect();
  }, []);
  return <div ref={el} className={`${className} flip-in`} data-seen={seen}>{children}</div>;
}
