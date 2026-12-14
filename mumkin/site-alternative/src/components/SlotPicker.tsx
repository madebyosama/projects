'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { dayKey, fmt, type SlotState, type Tz } from '@/lib/booking';
import Icon from './Icon';

// Times come from /api/slots (set in /app/availability). Held and booked times are shown but can't be picked.
type Slot = { at: string; state: SlotState };
const DAYS = 10; // days shown, starting from the first day with a time

// A stretch of calendar days, so days without times show as unavailable instead of disappearing.
function daysFrom(first: string, last: string) {
  const out: string[] = [];
  for (let t = Date.parse(`${first}T12:00:00Z`); out.length < DAYS && t <= Date.parse(`${last}T12:00:00Z`); t += 86_400_000) out.push(new Date(t).toISOString().slice(0, 10));
  return out;
}
const dayLabel = (key: string) => {
  const d = new Date(`${key}T12:00:00Z`);
  return { dow: d.toLocaleDateString('en-GB', { timeZone: 'UTC', weekday: 'short' }), d: d.getUTCDate(), full: d.toLocaleDateString('en-GB', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' }) };
};
export default function SlotPicker({ slug }: { slug: string }) {
  const [type, setType] = useState<'free' | 'paid'>('free');
  const [tz, setTz] = useState<Tz>('PKT');
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [day, setDay] = useState<string>();
  const [at, setAt] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/slots/${slug}`).then((r) => r.json()).then((d) => setSlots(d.slots)).catch(() => setFailed(true));
  }, [slug]);

  const byDay = new Map<string, Slot[]>();
  for (const s of slots ?? []) { const k = dayKey(s.at, tz); byDay.set(k, [...(byDay.get(k) ?? []), s]); }
  const keys = [...byDay.keys()];
  const days = keys.length ? daysFrom(keys[0], keys[keys.length - 1]) : [];
  const hasOpen = (k: string) => (byDay.get(k) ?? []).some((s) => s.state === 'open');
  const anyOpen = days.some(hasOpen);
  const shown = day && hasOpen(day) ? day : days.find(hasOpen);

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
      ) : !anyOpen ? (
        <p className="mk-muted">No open times right now. <Link href="/contact">Message us</Link> and we’ll find one.</p>
      ) : (
        <>
          <div className="mk-days" role="group" aria-label="Day">
            {days.map((d) => {
              const l = dayLabel(d), open = hasOpen(d), why = byDay.has(d) ? 'fully booked' : 'no times';
              return (
                <button key={d} className="mk-day" aria-pressed={d === shown} disabled={!open} title={open ? undefined : why}
                  aria-label={`${l.full}${open ? '' : `, ${why}`}`} onClick={() => { setDay(d); setAt(null); }}>
                  {l.dow}<b>{l.d}</b>
                </button>
              );
            })}
          </div>
          <div className="mk-slots" role="group" aria-label="Time">
            {(byDay.get(shown!) ?? []).map((s) => {
              const t = fmt(s.at, tz).time;
              return (
                <button key={s.at} className={`mk-slot${s.state === 'held' ? ' held' : ''}`} aria-pressed={at === s.at} disabled={s.state !== 'open'}
                  aria-label={s.state === 'open' ? t : `${t}, ${s.state === 'held' ? 'being held by someone else' : 'already booked'}`} onClick={() => setAt(s.at)}>
                  {t}
                </button>
              );
            })}
          </div>
          <div className="mk-legend-row" aria-hidden="true"><span><i />Free</span><span><i className="sel" />Your pick</span><span><i className="held" />Held</span><span><i className="off" />Booked or unavailable</span></div>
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
