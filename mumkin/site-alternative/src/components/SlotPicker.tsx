'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { fmt, type Tz } from '@/lib/booking';
import Icon from './Icon';

// Open times come from /api/slots, set by Mumkin in /app/availability.
export default function SlotPicker({ slug }: { slug: string }) {
  const [type, setType] = useState<'free' | 'paid'>('free');
  const [tz, setTz] = useState<Tz>('PKT');
  const [slots, setSlots] = useState<string[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [day, setDay] = useState<string>();
  const [at, setAt] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/slots/${slug}`).then((r) => r.json()).then((d) => setSlots(d.slots)).catch(() => setFailed(true));
  }, [slug]);

  const byDay = new Map<string, string[]>();
  for (const s of slots ?? []) { const d = fmt(s, tz).day; byDay.set(d, [...(byDay.get(d) ?? []), s]); }
  const days = [...byDay.keys()].slice(0, 10);
  const shown = day && byDay.has(day) ? day : days[0];

  return (
    <div className="mk-book" id="book">
      <h2>Book a session</h2>
      <div className="mk-seg" role="group" aria-label="Session type">
        <button aria-pressed={type === 'free'} onClick={() => setType('free')}>Free first call<small>About 20 minutes</small></button>
        <button aria-pressed={type === 'paid'} onClick={() => setType('paid')}>Coaching session<small>60 min · PKR 00,000</small></button>
      </div>
      <div className="mk-tz">
        <span>Times in {tz === 'PKT' ? 'Pakistan time (PKT)' : 'Saudi time (AST)'}</span>
        <button className="linkbtn" onClick={() => setTz(tz === 'PKT' ? 'AST' : 'PKT')}>Show {tz === 'PKT' ? 'Saudi' : 'Pakistan'} time</button>
      </div>
      {slots === null ? (
        <p className="mk-cap" role="status">{failed ? 'We couldn’t load the times. Please refresh the page.' : 'Loading times…'}</p>
      ) : !days.length ? (
        <p className="mk-muted">No open times right now. <Link href="/contact">Message us</Link> and we’ll find one.</p>
      ) : (
        <>
          <div className="mk-days" role="group" aria-label="Day">
            {days.map((d) => (
              <button key={d} className="mk-day" aria-pressed={d === shown} aria-label={d} onClick={() => { setDay(d); setAt(null); }}>
                {d.split(' ')[0]}<b>{d.split(' ')[1]}</b>
              </button>
            ))}
          </div>
          <div className="mk-slots" role="group" aria-label="Time">
            {(byDay.get(shown!) ?? []).map((s) => (
              <button key={s} className="mk-slot" aria-pressed={at === s} onClick={() => setAt(s)}>{fmt(s, tz).time}</button>
            ))}
          </div>
        </>
      )}
      <div style={{ marginBlockStart: 16 }}>
        {at ? (
          <Link className="mk-btn block" href={`/book/${slug}?type=${type}&at=${at}&tz=${tz}`}>
            {type === 'free' ? 'Book a free call' : 'Continue'} <Icon name="arrow" className="mk-flip" />
          </Link>
        ) : (
          <button className="mk-btn block" disabled>Choose a time first</button>
        )}
        <p className="mk-cap" style={{ margin: '8px 0 0', textAlign: 'center' }}>
          {type === 'free' ? 'Free, no payment, no commitment.' : 'You’ll pay by bank transfer to confirm.'}
        </p>
      </div>
    </div>
  );
}
