import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { fmt, isPast, openSlots } from '@/lib/booking';
import { getAvailability, getBookings } from '@/lib/bookings-db';
import { coaches } from '@/content/coaches';
import { saveAvailability } from '../actions';
import { signedIn } from '../store';
import AppNav from '../nav';

export const instant = false; // per-request login check
export const metadata: Metadata = { title: 'Availability · Mumkin app' };

export default async function Availability({ searchParams }: { searchParams: Promise<{ saved?: string; coach?: string; bad?: string }> }) {
  if (!(await signedIn())) redirect('/app');
  const q = await searchParams;
  const [avail, bookings] = await Promise.all([getAvailability(), getBookings()]);

  return (
    <section className="section tight">
      <div className="wrap" style={{ maxInlineSize: 960 }}>
        <AppNav now="/app/availability" title="Availability">
          <p className="lead-sm">Times each coach can take a session, in <b>Pakistan time</b>, one per line: <code>2026-12-16 16:00</code>. Clients see the future times that aren’t booked yet.</p>
        </AppNav>
        <div style={{ display: 'grid', gap: 'var(--space-6)' }}>
          {coaches.map((c) => {
            const mine = (avail[c.slug] ?? []).filter((s) => !isPast(s));
            const open = openSlots(mine, bookings, c.slug);
            const next = open[0] && fmt(open[0], 'PKT');
            return (
              <form key={c.slug} id={c.slug} action={saveAvailability.bind(null, c.slug)} className="card" style={{ scrollMarginBlockStart: 120 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'baseline' }}>
                  <h2 className="mk-h h3">{c.name}</h2>
                  <span className="mk-cap">{open.length} open · {mine.length - open.length} booked{next ? ` · next ${next.day}, ${next.time}` : ''}</span>
                </div>
                {q.saved === c.slug && <p className="mk-badge success" role="status">Saved</p>}
                {q.coach === c.slug && q.bad && <p className="mk-error" role="alert">Not saved. These lines aren’t a date and time like 2026-12-16 16:00: {q.bad}</p>}
                <label htmlFor={`slots-${c.slug}`} className="sr-only">Open times for {c.name}</label>
                <textarea id={`slots-${c.slug}`} name="slots" className="mk-textarea" style={{ marginBlock: 12, fontFamily: 'monospace' }}
                  rows={Math.min(12, Math.max(3, mine.length + 1))} defaultValue={mine.map((s) => s.replace('T', ' ')).join('\n')} />
                <button className="mk-btn sm">Save {c.name.split(' ')[0]}’s times</button>
              </form>
            );
          })}
        </div>
      </div>
    </section>
  );
}
