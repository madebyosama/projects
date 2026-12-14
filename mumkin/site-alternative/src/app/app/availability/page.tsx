import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { fmt, isPast, openSlots, todayPkt, type Booking } from '@/lib/booking';
import { getAvailability, getBookings } from '@/lib/bookings-db';
import { coaches } from '@/content/coaches';
import { addAvailability, removeSlot } from '../actions';
import { signedIn } from '../store';
import AppNav from '../nav';
import Icon from '@/components/Icon';

export const instant = false; // per-request login check
export const metadata: Metadata = { title: 'Availability · Mumkin app' };

const hours = Array.from({ length: 14 }, (_, i) => `${String(i + 8).padStart(2, '0')}:00`); // 8 am to 9 pm
const label = (t: string) => fmt(`2030-01-01T${t}`, 'PKT').time;

// All coaches with their numbers; search by name so it stays usable with hundreds of coaches.
function CoachTable({ q, avail, bookings }: { q: string; avail: Record<string, string[]>; bookings: Booking[] }) {
  const term = q.trim().toLowerCase();
  const rows = coaches.filter((c) => !term || c.name.toLowerCase().includes(term)).map((c) => {
    const mine = (avail[c.slug] ?? []).filter((s) => !isPast(s));
    const open = openSlots(mine, bookings, c.slug);
    return { c, open: open.length, booked: mine.length - open.length, next: open[0] && fmt(open[0], 'PKT') };
  });
  return (
    <section className="section tight">
      <div className="wrap">
        <AppNav now="/app/availability" title="Availability">
          <p className="lead-sm">When each coach can take a session. All times are Pakistan time. Clients see the open ones on the coach’s page.</p>
        </AppNav>
        <form role="search" className="mk-filterbar" style={{ marginBlockEnd: 'var(--space-6)' }}>
          <div className="mk-search">
            <label htmlFor="q" className="sr-only">Search coaches</label>
            <Icon name="search" />
            <input id="q" name="q" type="search" className="mk-input" placeholder="Search coaches by name" defaultValue={q} />
          </div>
          <button className="mk-btn secondary sm">Search</button>
          {term && <Link className="mk-btn text sm" href="/app/availability">Clear</Link>}
        </form>
        <p className="mk-cap" role="status" style={{ marginBlockEnd: 8 }}>{rows.length} {rows.length === 1 ? 'coach' : 'coaches'}{term ? ` matching “${q}”` : ''}</p>
        {rows.length > 0 && (
          <div className="compare-table-wrap">
            <table className="mk-compare">
              <thead><tr><th>Coach</th><th>Open times</th><th>Booked</th><th>Next open time (PKT)</th><th><span className="sr-only">Action</span></th></tr></thead>
              <tbody>
                {rows.map(({ c, open, booked, next }) => (
                  <tr key={c.slug}>
                    <td><b>{c.name}</b><br /><span className="mk-cap">{c.headline}</span></td>
                    <td>{open || <span className="mk-badge warning">None</span>}</td>
                    <td>{booked}</td>
                    <td>{next ? `${next.day}, ${next.time}` : '–'}</td>
                    <td><Link className="mk-btn secondary sm" href={`/app/availability?coach=${c.slug}`} aria-label={`Edit times for ${c.name}`}>Edit times</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default async function Availability({ searchParams }: { searchParams: Promise<{ coach?: string; q?: string; added?: string; error?: string }> }) {
  if (!(await signedIn())) redirect('/login');
  const q = await searchParams;
  const [avail, bookings] = await Promise.all([getAvailability(), getBookings()]);
  const c = coaches.find((x) => x.slug === q.coach);
  if (!c) return <CoachTable q={q.q ?? ''} avail={avail} bookings={bookings} />;
  const mine = (avail[c.slug] ?? []).filter((s) => !isPast(s));
  const open = new Set(openSlots(mine, bookings, c.slug));
  const byDay = new Map<string, string[]>();
  for (const s of mine) { const d = fmt(s, 'PKT').day; byDay.set(d, [...(byDay.get(d) ?? []), s]); }

  return (
    <section className="section tight">
      <div className="wrap" style={{ maxInlineSize: 960 }}>
        <AppNav now="/app/availability" title="Availability">
          <p className="lead-sm">When each coach can take a session. All times are Pakistan time. Clients see the open ones on the coach’s page.</p>
        </AppNav>

        <Link href="/app/availability" className="mk-btn text sm">← All coaches</Link>
        <h2 className="mk-h h2" style={{ marginBlock: '8px 24px' }}>{c.name}</h2>

        <div className="split" style={{ gap: 'var(--space-8)', alignItems: 'start' }}>
          <form action={addAvailability.bind(null, c.slug)} className="mk-formcard">
            <h2 className="mk-h h3" style={{ marginBlockEnd: 16 }}>Add times for {c.name.split(' ')[0]}</h2>
            {q.added && <p className="mk-badge success" role="status" style={{ marginBlockEnd: 16 }}>Added {q.added} {q.added === '1' ? 'time' : 'times'}</p>}
            {q.error && <p className="mk-error" role="alert" style={{ marginBlockEnd: 16 }}>Choose a date and at least one new time.</p>}
            <div className="mk-field">
              <label htmlFor="date">Date</label>
              <input id="date" name="date" type="date" className="mk-input" required min={todayPkt()} defaultValue={todayPkt()} />
            </div>
            <fieldset className="mk-field" style={{ border: 0, padding: 0 }}>
              <legend className="mk-legend">Times</legend>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(116px, 1fr))', gap: 6 }}>
                {hours.map((t) => <label key={t} className="mk-option" style={{ padding: '8px 10px', fontSize: 14 }}><input type="checkbox" name="time" value={t} /> {label(t)}</label>)}
              </div>
            </fieldset>
            <div className="mk-field">
              <label htmlFor="other">Another time <span className="opt">(optional, e.g. 4:30 pm)</span></label>
              <input id="other" name="other" type="time" step={900} className="mk-input" />
            </div>
            <div className="mk-field">
              <label htmlFor="weeks">Repeat</label>
              <select id="weeks" name="weeks" className="mk-select" defaultValue="1">
                <option value="1">Just this date</option>
                <option value="4">Same day every week, for 4 weeks</option>
                <option value="8">Same day every week, for 8 weeks</option>
                <option value="12">Same day every week, for 12 weeks</option>
              </select>
            </div>
            <button className="mk-btn block">Add times</button>
          </form>

          <div>
            <h2 className="mk-h h3" style={{ marginBlockEnd: 4 }}>Upcoming times</h2>
            <p className="mk-cap" style={{ marginBlockEnd: 16 }}>{open.size} open · {mine.length - open.size} booked</p>
            {!byDay.size && <p className="mk-muted">No times yet. Clients see “No open times right now” on {c.name.split(' ')[0]}’s page.</p>}
            <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
              {[...byDay].map(([day, slots]) => (
                <div key={day} className="card" style={{ padding: 'var(--space-4)' }}>
                  <b style={{ display: 'block', marginBlockEnd: 8 }}>{day}</b>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {slots.map((s) => open.has(s) ? (
                      <form key={s} action={removeSlot.bind(null, c.slug, s)}>
                        <button className="mk-chip" aria-label={`Remove ${day}, ${fmt(s, 'PKT').time}`} title="Remove this time">{fmt(s, 'PKT').time} <span aria-hidden="true">×</span></button>
                      </form>
                    ) : (
                      <span key={s} className="mk-badge success">{fmt(s, 'PKT').time} · booked</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
