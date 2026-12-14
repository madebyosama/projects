import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { fmt, isPast } from '@/lib/booking';
import { getBookings } from '@/lib/bookings-db';
import { coaches } from '@/content/coaches';
import { signedIn } from '../../store';
import AppNav from '../../nav';

export const instant = false; // per-request login check
export const metadata: Metadata = { title: 'Coach · Mumkin staff' };

export default async function CoachBookings({ params }: { params: Promise<{ slug: string }> }) {
  if (!(await signedIn())) redirect('/login');
  const { slug } = await params;
  const index = coaches.findIndex((c) => c.slug === slug);
  if (index === -1) notFound();
  const c = coaches[index];
  const list = (await getBookings()).filter((b) => b.coach === slug && b.status === 'confirmed' && !isPast(b.at)).sort((a, b) => a.at.localeCompare(b.at));

  return (
    <>
      <Link href="/app/coaches" className="mk-btn text sm">← Coaches</Link>
      <AppNav title={c.name}>
        <p className="mk-muted">{c.headline} · {list.length} upcoming confirmed {list.length === 1 ? 'session' : 'sessions'}</p>
        <div className="btn-row" style={{ marginBlockStart: 8 }}>
          <Link className="mk-btn secondary sm" href={`/app/availability?coach=${slug}`}>Edit availability</Link>
          <Link className="mk-btn secondary sm" href={`/app/content/coaches/${index}`}>Edit profile</Link>
          <a className="mk-btn text sm" href={`/coaches/${slug}`} target="_blank" rel="noreferrer">View public page</a>
        </div>
      </AppNav>
      <section className="ax-card">
        <div className="ax-card-head"><h2>Upcoming confirmed sessions</h2></div>
        {list.length ? (
          <ul className="ax-list">
            {list.map((b) => {
              const pkt = fmt(b.at, 'PKT'), ast = fmt(b.at, 'AST');
              return (
                <li key={b.ref}>
                  <Link href={`/app/bookings/${b.ref}`}>
                    <span className="when">{pkt.day}<b>{pkt.time} PKT</b><small>{ast.time} Saudi</small></span>
                    <span><b>{b.name}</b><small>{b.type === 'free' ? 'Free first call' : 'Coaching session'} · {b.phone}</small></span>
                    <span className="mk-cap">{b.ref}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : <p className="mk-muted" style={{ margin: 0 }}>No confirmed sessions coming up. Bookings still waiting for payment are in <Link href="/app/bookings">Bookings</Link>.</p>}
      </section>
    </>
  );
}
