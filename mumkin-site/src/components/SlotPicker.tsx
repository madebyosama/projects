'use client';
import Link from 'next/link';
import { useState } from 'react';
import Icon from './Icon';

// SAMPLE availability for the preview; the real one comes from /api/availability.
export const days = [
  { key: 'tue-16', dow: 'Tue', d: 16, slots: ['10:00 am', '4:00 pm', '7:00 pm'] },
  { key: 'wed-17', dow: 'Wed', d: 17, slots: ['11:00 am', '2:30 pm', '9:00 pm'] },
  { key: 'thu-18', dow: 'Thu', d: 18, slots: ['10:00 am', '5:00 pm'] },
  { key: 'fri-19', dow: 'Fri', d: 19, slots: [] },
  { key: 'sat-20', dow: 'Sat', d: 20, slots: ['12:00 pm', '3:00 pm', '6:30 pm'] },
];
const taken = new Set(['tue-16 10:00 am', 'wed-17 2:30 pm']);
const held = new Set(['sat-20 3:00 pm']);

export default function SlotPicker({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const [type, setType] = useState<'free' | 'paid'>('free');
  const [tz, setTz] = useState<'PKT' | 'AST'>('PKT');
  const [day, setDay] = useState(days[0].key);
  const [time, setTime] = useState<string | null>(null);
  const d = days.find((x) => x.key === day)!;
  const shift = (t: string) => {
    if (tz === 'PKT') return t;
    const [hm, ap] = t.split(' ');
    const [h, m] = hm.split(':').map(Number);
    let H = ((h % 12) + (ap === 'pm' ? 12 : 0)) - 2;
    if (H < 0) H += 24;
    return `${((H + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${H >= 12 ? 'pm' : 'am'}`;
  };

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
      <div className="mk-days" role="group" aria-label="Day">
        {days.map((x) => (
          <button key={x.key} className="mk-day" aria-pressed={x.key === day} disabled={!x.slots.length}
            aria-label={`${x.dow} ${x.d} December${x.slots.length ? '' : ', fully booked'}`} onClick={() => { setDay(x.key); setTime(null); }}>
            {x.dow}<b>{x.d}</b>
          </button>
        ))}
      </div>
      <div className="mk-slots" role="group" aria-label="Time">
        {d.slots.map((t) => {
          const id = `${day} ${t}`;
          const off = taken.has(id) || held.has(id);
          return (
            <button key={t} className={`mk-slot ${held.has(id) ? 'held' : ''}`} disabled={off} aria-pressed={time === t}
              aria-label={`${shift(t)}${taken.has(id) ? ', taken' : held.has(id) ? ', being held by someone else' : ''}`} onClick={() => setTime(t)}>
              {shift(t)}
            </button>
          );
        })}
      </div>
      {!compact && <div className="mk-legend-row"><span><i />Free</span><span><i className="sel" />Your pick</span><span><i className="held" />Held</span><span><i className="off" />Taken</span></div>}
      <div style={{ marginBlockStart: 16 }}>
        {time ? (
          <Link className="mk-btn block" href={`/book/${slug}?type=${type}&day=${day}&time=${encodeURIComponent(time)}&tz=${tz}`}>
            {type === 'free' ? 'Book a free call' : 'Hold this time'} <Icon name="arrow" className="mk-flip" />
          </Link>
        ) : (
          <button className="mk-btn block" disabled>Choose a time first</button>
        )}
        <p className="mk-cap" style={{ margin: '8px 0 0', textAlign: 'center' }}>
          {type === 'free' ? 'Free, no payment, no commitment.' : 'We’ll keep it for 30 minutes while you pay by bank transfer.'}
        </p>
      </div>
    </div>
  );
}
