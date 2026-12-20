import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { fmt, isPast, statusLabel, type Status } from '@/lib/booking';
import { getBookings } from '@/lib/bookings-db';
import { getCoach } from '@/content/coaches';
import { signedIn } from '../store';
import AppNav from '../nav';

export const instant = false; // per-request login check
export const metadata: Metadata = { title: 'Bookings · Mumkin app' };

const badge: Record<Status, string> = { 'payment-sent': 'warning', 'awaiting-payment': 'clay', confirmed: 'success', cancelled: 'plain' };

export default async function Bookings({ searchParams }: { searchParams: Promise<{ status?: string; past?: string }> }) {
  if (!(await signedIn())) redirect('/login');
  const q = await searchParams;
  const past = q.past === '1';
  const list = (await getBookings())
    .filter((b) => (!q.status || b.status === q.status) && isPast(b.at) === past)
    .sort((a, b) => (past ? b.at.localeCompare(a.at) : a.at.localeCompare(b.at)));
  const link = (p: { status?: string; past?: boolean }) => `/app/bookings?${new URLSearchParams({ ...(p.status && { status: p.status }), ...(p.past && { past: '1' }) })}`;

  return (
    <section className="section tight">
      <div className="wrap">
        <AppNav now="/app/bookings" title="Bookings" />
        <div className="mk-filterbar" style={{ marginBlockEnd: 'var(--space-6)' }}>
          {[['', 'All'], ...Object.entries(statusLabel)].map(([s, l]) => (
            <Link key={s} className="mk-chip" aria-pressed={(q.status ?? '') === s} href={link({ status: s, past })}>{l}</Link>
          ))}
          <Link className="mk-btn text sm" href={link({ status: q.status, past: !past })}>{past ? 'Show upcoming' : 'Show past'}</Link>
        </div>
        {list.length ? (
          <div className="compare-table-wrap">
            <table className="mk-compare">
              <thead><tr><th>When (PKT)</th><th>Client</th><th>Coach</th><th>Session</th><th>Status</th><th>Reference</th></tr></thead>
              <tbody>
                {list.map((b) => {
                  const w = fmt(b.at, 'PKT');
                  return (
                    <tr key={b.ref}>
                      <td>{w.day}, {w.time}</td>
                      <td><b>{b.name}</b><br /><span className="mk-cap">{b.phone}</span></td>
                      <td>{getCoach(b.coach)?.name ?? b.coach}</td>
                      <td>{b.type === 'free' ? 'Intro call' : 'Paid session'}</td>
                      <td><span className={`mk-badge ${badge[b.status]}`}>{statusLabel[b.status]}</span></td>
                      <td><Link href={`/app/bookings/${b.ref}`}>{b.ref}</Link></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="lead-sm">No {past ? 'past' : 'upcoming'} bookings{q.status ? ` marked “${statusLabel[q.status as Status] ?? q.status}”` : ''}.</p>
        )}
      </div>
    </section>
  );
}
