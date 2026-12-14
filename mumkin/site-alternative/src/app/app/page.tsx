import Link from 'next/link';
import type { Metadata } from 'next';
import { signIn } from './actions';
import AppNav from './nav';
import { getBookings } from '@/lib/bookings-db';
import { isPast } from '@/lib/booking';
import { canEdit, collections, read, signedIn } from './store';

export const instant = false; // per-request login check
export const metadata: Metadata = { title: 'Mumkin app' };

type Item = { name?: string; title?: string; text?: string };
const titleOf = (x: Item) => x.name ?? x.title ?? (x.text && x.text.length > 70 ? x.text.slice(0, 70) + '…' : x.text) ?? 'Untitled';

export default async function Admin({ searchParams }: { searchParams: Promise<{ error?: string; deleted?: string }> }) {
  const q = await searchParams;
  if (!(await signedIn())) {
    return (
      <section className="section">
        <div className="wrap" style={{ maxInlineSize: 520 }}>
          <span className="mk-eyebrow">Mumkin app</span>
          <h1 className="mk-h h1" style={{ marginBlock: '16px 24px' }}>Sign in</h1>
          {process.env.CMS_PASSWORD ? (
            <form action={signIn} className="mk-formcard">
              <div className="mk-field">
                <label htmlFor="pw">Password</label>
                <input id="pw" name="password" type="password" className="mk-input" required autoComplete="current-password"
                  aria-invalid={q.error ? true : undefined} aria-describedby={q.error ? 'pw-err' : undefined} />
                {q.error && <p id="pw-err" className="mk-error" role="alert">That password isn’t right.</p>}
              </div>
              <button className="mk-btn block">Sign in</button>
            </form>
          ) : (
            <p className="lead">The app is off. Set <code>CMS_PASSWORD</code> in <code>.env.local</code> and restart the server.</p>
          )}
        </div>
      </section>
    );
  }

  const bookings = await getBookings();
  const toCheck = bookings.filter((b) => b.status === 'payment-sent').length;
  const waiting = bookings.filter((b) => b.status === 'awaiting-payment').length;
  const upcoming = bookings.filter((b) => b.status === 'confirmed' && !isPast(b.at)).length;
  return (
    <section className="section tight">
      <div className="wrap">
        <AppNav now="/app" title="Overview" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-4)', marginBlockEnd: 'var(--space-12)' }}>
          {[
            ['Payments to check', toCheck, '/app/bookings?status=payment-sent'],
            ['Waiting for payment', waiting, '/app/bookings?status=awaiting-payment'],
            ['Upcoming confirmed', upcoming, '/app/bookings?status=confirmed'],
          ].map(([label, n, href]) => (
            <Link key={href} href={String(href)} className="card" style={{ textDecoration: 'none' }}>
              <b className="mk-price" style={{ display: 'block' }}>{n}</b><span className="mk-muted">{label}</span>
            </Link>
          ))}
        </div>
        <h2 id="content" className="mk-h h2" style={{ marginBlockEnd: 8 }}>Content</h2>
        <p className="lead-sm" style={{ marginBlockEnd: 24 }}>{canEdit ? 'Changes save to src/content/data. Commit them to publish.' : 'Read only on the live site. Edit on the local preview, then deploy.'}</p>
        {q.deleted && <p className="mk-badge success" role="status" style={{ marginBlockEnd: 24 }}>Deleted</p>}
        <div style={{ display: 'grid', gap: 'var(--space-6)' }}>
          {Object.entries(collections).map(([name, label]) => {
            const data = read(name);
            const items = Array.isArray(data) ? (data as Item[]) : null;
            return (
              <div key={name} id={name} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBlockEnd: items ? 12 : 0 }}>
                  <h2 className="mk-h h3">{label}{items && <span className="mk-cap"> · {items.length}</span>}</h2>
                  {items ? canEdit && <Link className="mk-btn sm" href={`/app/content/${name}/new`}>Add</Link> : <Link className="mk-btn secondary sm" href={`/app/content/${name}/0`}>Edit</Link>}
                </div>
                {items && (
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                    {items.map((x, i) => (
                      <li key={i} style={{ borderBlockStart: '1px solid var(--line)' }}>
                        <Link href={`/app/content/${name}/${i}`} style={{ display: 'block', padding: '12px 0', color: 'var(--ink)' }}>{titleOf(x)}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
