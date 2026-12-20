import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { fmt, isPast } from '@/lib/booking';
import { getBookings } from '@/lib/bookings-db';
import { coaches } from '@/content/coaches';
import Icon from '@/components/Icon';
import { signedIn } from '../store';
import AppNav from '../nav';

export const instant = false; // per-request login check
export const metadata: Metadata = { title: 'Coaches · Mumkin staff' };

export default async function Coaches({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  if (!(await signedIn())) redirect('/login');
  const q = (await searchParams).q ?? '';
  const term = q.trim().toLowerCase();
  const upcoming = (await getBookings()).filter((b) => b.status === 'confirmed' && !isPast(b.at)).sort((a, b) => a.at.localeCompare(b.at));
  const rows = coaches.filter((c) => !term || c.name.toLowerCase().includes(term)).map((c) => {
    const mine = upcoming.filter((b) => b.coach === c.slug);
    return { c, count: mine.length, next: mine[0] };
  });

  return (
    <>
      <AppNav title="Coaches"><p className="mk-muted">Each coach’s upcoming confirmed sessions. Open a coach to see the list.</p></AppNav>
      <form role="search" className="mk-filterbar" style={{ marginBlockEnd: 'var(--space-4)' }}>
        <div className="mk-search">
          <label htmlFor="q" className="sr-only">Search coaches</label>
          <Icon name="search" />
          <input id="q" name="q" type="search" className="mk-input" placeholder="Search coaches by name" defaultValue={q} />
        </div>
        <button className="mk-btn secondary sm">Search</button>
        {term && <Link className="mk-btn text sm" href="/app/coaches">Clear</Link>}
      </form>
      <p className="mk-cap" role="status" style={{ marginBlockEnd: 8 }}>{rows.length} {rows.length === 1 ? 'coach' : 'coaches'}{term ? ` matching “${q}”` : ''}</p>
      {rows.length > 0 && (
        <div className="compare-table-wrap">
          <table className="mk-compare">
            <thead><tr><th>Coach</th><th>Upcoming confirmed</th><th>Next session (PKT)</th><th><span className="sr-only">Action</span></th></tr></thead>
            <tbody>
              {rows.map(({ c, count, next }) => {
                const w = next && fmt(next.at, 'PKT');
                return (
                  <tr key={c.slug}>
                    <td><b>{c.name}</b><br /><span className="mk-cap">{c.headline}</span></td>
                    <td>{count}</td>
                    <td>{w ? <>{w.day}, {w.time}<br /><span className="mk-cap">{next.name}</span></> : '–'}</td>
                    <td><Link className="mk-btn secondary sm" href={`/app/coaches/${c.slug}`} aria-label={`Bookings for ${c.name}`}>View</Link></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
