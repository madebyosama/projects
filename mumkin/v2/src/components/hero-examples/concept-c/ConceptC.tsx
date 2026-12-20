import Link from 'next/link';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { coaches, getCoach } from '@/content/coaches';
import { quotes } from '@/content/library';
import { fmt, openSlots } from '@/lib/booking';
import { getAvailability, getBookings } from '@/lib/bookings-db';
import Icon from '@/components/Icon';
import Tag from '../Tag';
import './concept-c.css';

// C: lead with proof and urgency: a real quote and the real next available call.
async function NextFree() {
  await connection();
  const [avail, bookings] = await Promise.all([getAvailability(), getBookings()]);
  const next = coaches
    .map((c) => ({ c, at: openSlots(avail[c.slug] ?? [], bookings, c.slug)[0] }))
    .filter((x) => x.at).sort((a, b) => a.at!.localeCompare(b.at!))[0];
  if (!next) return <p className="hc-c-next"><Icon name="calendar" /> <span><b>Start with an intro call</b><small>About 20 minutes</small></span></p>;
  const w = fmt(next.at!, 'PKT');
  return (
    <Link className="hc-c-next" href={`/book/${next.c.slug}?type=free&at=${next.at}&tz=PKT`}>
      <Icon name="calendar" />
      <span><b>Next available call: {w.day}, {w.time} PKT</b><small>with {next.c.name}</small></span>
      <Icon name="arrow" className="mk-flip" />
    </Link>
  );
}
export default function ConceptC() {
  const q = quotes[0];
  const who = q.coaches.map((s) => getCoach(s)?.name).filter(Boolean).join(' and ');
  return (
    <section className="hc hc-c" data-theme="navy" aria-labelledby="hc-c-title">
      <img className="hc-c-photo" src="/images/mumkin/umair-coaching.webp" alt="" />
      <div className="wrap hc-c-inner">
        <Tag name="C" idea="Lead with proof and a next step: a real client quote and the real next available call." />
        <h2 id="hc-c-title" className="hc-title">What’s next is possible.</h2>
        <p className="lead">Coaching for your career, your team and your family, with coaches who understand life in Pakistan and Saudi Arabia.</p>
        <figure className="hc-c-quote">
          <blockquote>“{q.text}”</blockquote>
          <figcaption>{q.name}, {q.role.toLowerCase()}, coached by {who}</figcaption>
        </figure>
        <div className="hc-c-actions">
          <Link className="mk-btn" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>
          <Suspense fallback={<p className="hc-c-next" aria-hidden="true" />}><NextFree /></Suspense>
        </div>
      </div>
    </section>
  );
}
