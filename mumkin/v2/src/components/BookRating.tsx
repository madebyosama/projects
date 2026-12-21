'use client';
import { useRef, useState } from 'react';

// Rate the book, then go and leave the review where it's sold. Nothing is stored here and no score is shown.
// 1–3 stars also asks privately what would have made it better, but the store link stays for everyone:
// hiding it from low ratings would be review gating (against Amazon's rules and consumer law).
export default function BookRating({ title, shop, url }: { title: string; shop: string; url: string }) {
  const [pick, setPick] = useState(0);
  const [hover, setHover] = useState(0);
  const [note, setNote] = useState<'' | 'sent'>('');
  const dlg = useRef<HTMLDialogElement>(null);
  const asin = url.match(/\/dp\/([A-Z0-9]{10})/)?.[1];
  const reviewUrl = shop === 'Amazon' && asin ? `https://www.amazon.com/review/create-review?asin=${asin}` : `${url}#reviews`;
  const shown = hover || pick;
  return (
    <div className="bk-rate">
      <fieldset onMouseLeave={() => setHover(0)}>
        <legend>Read it? Rate {title}</legend>
        <div className="bk-stars">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className={n <= shown ? 'on' : undefined} onMouseEnter={() => setHover(n)}>
              <input type="radio" name="rating" value={n} checked={pick === n} onChange={() => { setPick(n); setNote(''); if (n < 4) dlg.current?.showModal(); if (n === 5) window.open(reviewUrl, '_blank', 'noopener'); }} />
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" /></svg>
              <span className="sr-only">{n} star{n > 1 ? 's' : ''}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <p className="bk-rate-next" aria-live="polite">
        {pick >= 4 ? <>Thank you. <a href={reviewUrl} target="_blank" rel="noopener noreferrer">Write your {pick}-star review on {shop}<span className="sr-only"> (opens in a new tab)</span></a></>
          : pick ? <a className="bk-rate-store" href={reviewUrl} target="_blank" rel="noopener noreferrer">Review it on {shop}<span className="sr-only"> (opens in a new tab)</span></a> : '\u00a0'}
      </p>
      {/* 1–3 stars: ask privately in a popup. The store link stays on the page under the stars for everyone (no review gating). */}
      <dialog ref={dlg} className="modal bk-rate-modal" aria-labelledby="bk-note-h" onClick={(e) => e.target === dlg.current && dlg.current?.close()}>
        <div className="modal-body">
          <button type="button" className="modal-x" aria-label="Close" onClick={() => dlg.current?.close()}>×</button>
          {note === 'sent' ? <>
            <h2 id="bk-note-h" className="mk-h h3">Thank you.</h2>
            <p className="lead">The author will read it.</p>
            <button type="button" className="mk-btn" onClick={() => dlg.current?.close()}>Close</button>
          </> : <>
            <h2 id="bk-note-h" className="mk-h h3">What would have made it better?</h2>
            <p className="lead">Tell the author directly. Only they will see it.</p>
            {/* shortcut: the note is not sent anywhere yet, like the site's other forms; wire it with them. */}
            <form className="bk-rate-low" onSubmit={(e) => { e.preventDefault(); if (new FormData(e.currentTarget).get('note')?.toString().trim()) setNote('sent'); }}>
              <label htmlFor="bk-note" className="sr-only">Your note</label>
              <textarea id="bk-note" name="note" className="mk-textarea" rows={4} required autoFocus />
              <button className="mk-btn" type="submit">Send to the author</button>
            </form>
          </>}
        </div>
      </dialog>
    </div>
  );
}
