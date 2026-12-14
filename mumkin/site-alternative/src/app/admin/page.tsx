import Link from 'next/link';
import type { Metadata } from 'next';
import { signIn, signOut } from './actions';
import { canEdit, collections, read, signedIn } from './store';

export const instant = false; // per-request login check
export const metadata: Metadata = { title: 'CMS' };

type Item = { name?: string; title?: string; text?: string };
const titleOf = (x: Item) => x.name ?? x.title ?? (x.text && x.text.length > 70 ? x.text.slice(0, 70) + '…' : x.text) ?? 'Untitled';

export default async function Admin({ searchParams }: { searchParams: Promise<{ error?: string; deleted?: string }> }) {
  const q = await searchParams;
  if (!(await signedIn())) {
    return (
      <section className="section">
        <div className="wrap" style={{ maxInlineSize: 520 }}>
          <span className="mk-eyebrow">Mumkin CMS</span>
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
            <p className="lead">The CMS is off. Set <code>CMS_PASSWORD</code> in <code>.env.local</code> and restart the server.</p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="section tight">
      <div className="wrap">
        <div className="section-head" style={{ marginBlockEnd: 'var(--space-8)' }}>
          <div>
            <span className="mk-eyebrow">Mumkin CMS</span>
            <h1 className="mk-h h1" style={{ marginBlockStart: 16 }}>Content</h1>
            <p className="lead-sm">{canEdit ? 'Changes save to src/content/data. Commit them to publish.' : 'Read only on the live site. Edit on the local preview, then deploy.'}</p>
          </div>
          <form action={signOut}><button className="mk-btn secondary sm">Sign out</button></form>
        </div>
        {q.deleted && <p className="mk-badge success" role="status" style={{ marginBlockEnd: 24 }}>Deleted</p>}
        <div style={{ display: 'grid', gap: 'var(--space-6)' }}>
          {Object.entries(collections).map(([name, label]) => {
            const data = read(name);
            const items = Array.isArray(data) ? (data as Item[]) : null;
            return (
              <div key={name} id={name} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBlockEnd: items ? 12 : 0 }}>
                  <h2 className="mk-h h3">{label}{items && <span className="mk-cap"> · {items.length}</span>}</h2>
                  {items ? canEdit && <Link className="mk-btn sm" href={`/admin/${name}/new`}>Add</Link> : <Link className="mk-btn secondary sm" href={`/admin/${name}/0`}>Edit</Link>}
                </div>
                {items && (
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                    {items.map((x, i) => (
                      <li key={i} style={{ borderBlockStart: '1px solid var(--line)' }}>
                        <Link href={`/admin/${name}/${i}`} style={{ display: 'block', padding: '12px 0', color: 'var(--ink)' }}>{titleOf(x)}</Link>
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
