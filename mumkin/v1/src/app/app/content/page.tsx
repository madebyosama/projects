import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import AppNav from '../nav';
import { canEdit, collections, read, signedIn } from '../store';

export const instant = false; // per-request login check
export const metadata: Metadata = { title: 'Content · Mumkin staff' };

type Item = { name?: string; title?: string; text?: string };
const titleOf = (x: Item) => x.name ?? x.title ?? (x.text && x.text.length > 70 ? x.text.slice(0, 70) + '…' : x.text) ?? 'Untitled';

export default async function Content({ searchParams }: { searchParams: Promise<{ deleted?: string }> }) {
  if (!(await signedIn())) redirect('/login');
  const q = await searchParams;
  return (
    <>
      <AppNav title="Content">
        <p className="mk-muted">{canEdit ? 'Changes save to src/content/data. Commit them to publish.' : 'Read only on the live site. Edit on the local preview, then deploy.'}</p>
      </AppNav>
      {q.deleted && <p className="mk-badge success" role="status" style={{ marginBlockEnd: 16 }}>Deleted</p>}
      <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
        {Object.entries(collections).map(([name, label]) => {
          const data = read(name);
          const items = Array.isArray(data) ? (data as Item[]) : null;
          return (
            <section key={name} id={name} className="ax-card">
              <div className="ax-card-head">
                <h2>{label}{items && <span className="mk-cap"> · {items.length}</span>}</h2>
                {items ? canEdit && <Link className="mk-btn sm" href={`/app/content/${name}/new`}>Add</Link> : <Link className="mk-btn secondary sm" href={`/app/content/${name}/0`}>Edit</Link>}
              </div>
              {items && (
                <ul className="ax-list">
                  {items.map((x, i) => <li key={i}><Link href={`/app/content/${name}/${i}`}>{titleOf(x)}</Link></li>)}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
