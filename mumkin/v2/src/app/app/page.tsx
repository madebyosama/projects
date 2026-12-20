import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import AppNav from './nav';
import { getBookings } from '@/lib/bookings-db';
import { fmt, isPast, statusLabel } from '@/lib/booking';
import { getCoach } from '@/content/coaches';
import { signedIn } from './store';

export const instant = false; // per-request login check
export const metadata: Metadata = { title: 'Overview · Mumkin staff' };

export default async function Overview() {
  if (!(await signedIn())) redirect('/login');
  const bookings = await getBookings();
  const live = bookings.filter((b) => b.status !== 'cancelled' && !isPast(b.at)).sort((a, b) => a.at.localeCompare(b.at));
  const count = (s: string) => live.filter((b) => b.status === s).length;
  return (
    <>
      <AppNav title="Overview" />
      <div className="ax-stats">
        {[
          ['Payments to check', count('payment-sent'), '/app/bookings?status=payment-sent'],
          ['Waiting for payment', count('awaiting-payment'), '/app/bookings?status=awaiting-payment'],
          ['Upcoming confirmed', count('confirmed'), '/app/bookings?status=confirmed'],
        ].map(([label, n, href]) => (
          <Link key={href} href={String(href)} className="ax-card ax-stat"><b>{n}</b><span>{label}</span></Link>
        ))}
      </div>
      <section className="ax-card">
        <div className="ax-card-head"><h2>Next sessions</h2><Link href="/app/bookings">All bookings</Link></div>
        {live.length ? (
          <ul className="ax-list">
            {live.slice(0, 6).map((b) => {
              const w = fmt(b.at, 'PKT');
              return (
                <li key={b.ref}>
                  <Link href={`/app/bookings/${b.ref}`}>
                    <span className="when">{w.day}<b>{w.time}</b></span>
                    <span><b>{b.name}</b><small>with {getCoach(b.coach)?.name ?? b.coach} · {b.type === 'free' ? 'Intro call' : 'Paid session'}</small></span>
                    <span className="mk-badge plain">{statusLabel[b.status]}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : <p className="mk-muted" style={{ margin: 0 }}>No upcoming sessions yet. Add open times in <Link href="/app/availability">Availability</Link>.</p>}
      </section>
    </>
  );
}
