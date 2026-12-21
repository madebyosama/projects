'use client';
import { useEffect, useId, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import { quotes } from '@/content/library';

// Archived (row version, kept in /archive): a row of cards, each quote under its card; the arrows scroll the row one card at a time (it also scrolls by touch or trackpad).
// Each card shows only a three-line sentence taken word for word from a published quote;
// quotes with no sentence that short (the anonymous one) stay on the Stories page.
export function TestimonialRow() {
  const row = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState([true, false]);
  const check = () => { const r = row.current; if (r) setEnds([r.scrollLeft < 4, r.scrollLeft + r.clientWidth > r.scrollWidth - 4]); };
  useEffect(() => { check(); addEventListener('resize', check); return () => removeEventListener('resize', check); }, []);
  const step = (d: number) => { const r = row.current; const li = r?.querySelector('li'); if (r && li) r.scrollBy({ left: d * (li.clientWidth + 24) }); };
  return (
    <section className="section tsr" aria-labelledby="tsr-h">
      <div className="wrap tsr-head">
        <h2 id="tsr-h" className="mk-h h2">In their words.</h2>
        <div className="tsr-arrows">
          <button type="button" onClick={() => step(-1)} disabled={ends[0]} aria-label="Previous"><Icon name="arrow" className="mk-flip tsr-prev" /></button>
          <button type="button" onClick={() => step(1)} disabled={ends[1]} aria-label="Next"><Icon name="arrow" className="mk-flip" /></button>
        </div>
      </div>
      <ul className="tsr-row" ref={row} onScroll={check}>
        {quotes.filter((q) => q.short).map((q, j) => (
          <li key={q.name + j}>
            {/* shortcut: the play mark is decoration only, there are no testimonial videos yet; make each card play its video once Mumkin records them. */}
            <div className="tsr-frame" aria-hidden="true"><span className="tsr-play"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></span></div>
            <figure style={{ margin: 0, display: 'grid', gap: 16 }}>
              <blockquote><p>“{q.short}”</p></blockquote>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

const PLAY = <span className="tsr-play"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></span>;

// Live version: title and arrows on top (as in the row version), then a row with the current card large in the middle and
// smaller faded cards either side; the current quote sits under it. Moves on every 8s, stops while hovered or focused,
// never by itself for reduced motion. Cards are brand navy at 50% with a decorative play mark (no testimonial videos yet).
// edge={false} is the earlier version: two cards each side, the space beyond left empty on wide screens.
export default function Testimonials({ edge = true }: { edge?: boolean }) {
  const h = useId();
  const list = quotes.filter((q) => q.short);
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  // The cards repeat the list so the row runs edge to edge even on very wide screens (the cards carry no text).
  const cards = Array.from({ length: edge ? 4 : 2 }, () => list).flat(), n = list.length, m = cards.length, half = Math.floor(m / 2);
  const [dir, setDir] = useState(0);
  const go = (d: number) => { setDir(d); setI((x) => (x + d + m) % m); };
  useEffect(() => {
    if (hold || n < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(1), 8000);
    return () => clearTimeout(t);
  }, [i, hold, n]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <section className="section tsr tsc" aria-roledescription="carousel" aria-labelledby={h}
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="wrap tsr-head">
        <h2 id={h} className="mk-h h2">Told by the people we coach.</h2>
        <div className="tsr-arrows">
          <button type="button" onClick={() => go(-1)} aria-label="Previous"><Icon name="arrow" className="mk-flip tsr-prev" /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next"><Icon name="arrow" className="mk-flip" /></button>
        </div>
      </div>
      <div className="tsc-track" aria-hidden="true">
        {cards.map((q, j) => {
          const d = ((j - i + m + half) % m) - half; // place every card relative to the current one, wrapping round
          // The card that just wrapped round from one end to the other jumps there off screen instead of flying across.
          const jump = (dir === 1 && d === half - 1) || (dir === -1 && d === -half);
          return (
            <button key={q.name + j} type="button" tabIndex={-1} className={`tsc-card${d === 0 ? ' on' : ''}${jump ? ' jump' : ''}${(edge ? d === -half || d === half - 1 : Math.abs(d) >= 3) ? ' end' : ''}`} style={{ '--d': d, zIndex: 10 - Math.abs(d) } as React.CSSProperties} onClick={() => { setDir(0); setI(j); }}>
              {/* shortcut: decorative play mark, no videos yet; play each card's video once Mumkin records them. */}
              {PLAY}
            </button>
          );
        })}
      </div>
      {/* Every quote shares one grid cell, so the block keeps the same height: no jump between slides. */}
      <div className="tsc-stack" aria-live={hold ? 'polite' : 'off'}>
        {list.map((q, j) => (
          <blockquote key={q.name + j} className={j === i % n ? 'on' : ''} aria-hidden={j !== i % n}><p>“{q.short}”</p></blockquote>
        ))}
      </div>
    </section>
  );
}
