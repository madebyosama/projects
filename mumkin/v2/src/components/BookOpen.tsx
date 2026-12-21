'use client';
import { useEffect, useRef, useState } from 'react';
import type { Book } from '@/content/library';

// Opens the cover and turns a few front-matter pages. Pages are built only from the book's real details;
// shortcut: no scanned interior pages yet, swap a leaf's face for an <img> once the authors share page images.
export default function BookOpen({ b }: { b: Book }) {
  const [at, setAt] = useState(0); // leaves turned: 0 is closed
  const [flat, setFlat] = useState(false); // lying open on the table (untilted, shifted so the spread is centred)
  const book = useRef<HTMLDivElement>(null);
  const [tug, setTug] = useState(false); // the last page lifts a little and settles: there's no more to turn
  const rtl = b.language === 'Urdu'; // Urdu books open the other way
  const ur = rtl ? { lang: 'ur', dir: 'rtl' as const } : {};
  const leaves = [
    {
      front: <img src={`/images/books/${b.slug}.webp`} alt="" draggable={false} />,
      back: <div className="pg pg-half"><span>{b.title}</span><i>i</i></div>,
    },
    {
      front: (
        <div className="pg pg-title">
          <h3>{b.title}</h3>
          <p {...ur}>{b.tagline}</p>
          <b>{b.author}</b>
          <small>Mumkin</small>
          <i>ii</i>
        </div>
      ),
      back: (
        <div className="pg pg-credits">
          {b.credits.map((c) => <p key={c}>{c}</p>)}
          <small>{[b.language, b.pages && `${b.pages} pages`, b.editions.join(' and ')].filter(Boolean).join(' · ')}</small>
          <i>iii</i>
        </div>
      ),
    },
  ];
  const last = b.themes.length
    ? <div className="pg pg-text"><h4>In this book</h4><ol>{b.themes.map((t) => <li key={t}>{t}</li>)}</ol><a className="pg-cta" href={b.buyUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>The rest is in the book. Get your copy ↗<span className="sr-only"> (opens in a new tab)</span></a><i>iv</i></div>
    : <div className="pg pg-text"><h4>About this book</h4><p>{b.summary}</p><a className="pg-cta" href={b.buyUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>The rest is in the book. Get your copy ↗<span className="sr-only"> (opens in a new tab)</span></a><i>iv</i></div>;

  // Close the way it opened, in reverse: pages turn back one at a time, then the cover, and the book tilts back.
  const close = () => {
    const back = (n: number) => {
      setAt(n);
      if (n > 0) setTimeout(() => back(n - 1), 450);
      else setTimeout(() => setFlat(false), 850); // the cover lands on the pages first, then the book tilts back
    };
    back(at - 1);
  };
  const turn = (d: 1 | -1) => {
    if (d === 1 && at === leaves.length) { setTug(true); setTimeout(() => setTug(false), 650); return; } // nothing left to turn: the page tugs
    if (d === -1 && at === 1) { close(); return; } // back past the first page: the cover closes
    setAt(Math.max(1, Math.min(leaves.length, at + d)));
  };
  // Click the page in front of you to turn forward, the page you've turned to go back; back past the first page closes the book.
  const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    turn(e.clientX >= r.left && e.clientX <= r.right ? 1 : -1);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const k = rtl ? { ArrowLeft: 1, ArrowRight: -1 } : { ArrowRight: 1, ArrowLeft: -1 };
    const d = e.key === 'Enter' || e.key === ' ' ? 1 : (k as Record<string, 1 | -1>)[e.key];
    if (e.key === 'Escape') close(); else if (d) { e.preventDefault(); turn(d); }
  };

  // Clicking anywhere off the book closes it.
  useEffect(() => {
    if (!at) return;
    const off = (e: PointerEvent) => { if (!book.current?.contains(e.target as Node)) close(); };
    document.addEventListener('pointerdown', off);
    return () => document.removeEventListener('pointerdown', off);
  });

  const openBook = () => { setFlat(true); setTimeout(() => setAt(1), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650); }; // the book settles flat first, then the cover lifts (both at once looked like the cover sliding)

  // One book for every state: shut it sits tilted like the cover elsewhere on the site, open it lies flat. No swap, so nothing jumps.
  return (
    <div className={`bk-open${rtl ? ' rtl' : ''}${flat ? ' is-open' : ''}`}>
      <div ref={book} className={`bk-book${tug ? ' tug' : ''}`} role={at ? 'group' : 'button'} tabIndex={0} style={{ '--board': b.board } as React.CSSProperties}
        aria-label={at ? `${b.title}, page ${at} of ${leaves.length}. Click or press the arrow keys to turn; turn back past the first page or press Escape to close.` : `Open ${b.title}`}
        onClick={(e) => (at ? onClick(e) : openBook())} onKeyDown={(e) => (at ? onKey(e) : (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), openBook()))}>
        <div className="bk-face base">{last}</div>
        {leaves.map((l, i) => (
          <div key={i} className={`bk-leaf${at > i ? ' turned' : ''}`} style={{ zIndex: at > i ? i + 1 : leaves.length - i + 1 }} aria-hidden={at !== i && at !== i + 1}>
            <div className="bk-face front">{l.front}</div>
            <div className="bk-face back">{l.back}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
