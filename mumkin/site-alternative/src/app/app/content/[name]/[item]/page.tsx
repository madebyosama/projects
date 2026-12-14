import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { shapeOf, type Choices, type Json, type Node } from '@/lib/cms';
import { deleteItem, saveItem } from '../../../actions';
import { canEdit, choices, collections, labels, read, signedIn } from '../../../store';

export const instant = false; // per-request login check
export const metadata: Metadata = { title: 'Edit · CMS' };

const human = (k: string) => labels[k] ?? (k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase()));
const id = (path: string) => `f-${path.replace(/\./g, '-')}`;

// One form control per value, chosen from the shape of the content.
function Field({ node, path, name, value, ch }: { node: Node; path: string; name: string; value: Json | undefined; ch: Choices }) {
  const pick = ch[name];
  const label = human(name);
  if (node.t === 'object') {
    return (
      <fieldset className="mk-formcard" style={{ marginBlockEnd: 'var(--space-4)', padding: 'var(--space-4)' }}>
        {path && <legend className="mk-legend">{label}</legend>}
        {Object.entries(node.fields).map(([k, n]) => (
          <Field key={k} node={n} path={path ? `${path}.${k}` : k} name={k} value={(value as Record<string, Json> | undefined)?.[k]} ch={ch} />
        ))}
      </fieldset>
    );
  }
  if (node.t === 'items') {
    const list = (Array.isArray(value) ? value : []) as Json[];
    return (
      <fieldset style={{ border: 0, padding: 0, margin: '0 0 var(--space-4)' }}>
        <legend className="mk-legend">{label}</legend>
        <p className="mk-help" style={{ marginBlock: '0 8px' }}>Clear every box in an item to remove it. Fill the last one to add.</p>
        <input type="hidden" name={`${path}.count`} value={list.length + 1} />
        {[...list, undefined].map((v, i) => <Field key={i} node={node.item} path={`${path}.${i}`} name={`${name} ${i + 1}`} value={v} ch={ch} />)}
      </fieldset>
    );
  }
  if (node.t === 'bool') {
    return <label className="mk-check"><input type="checkbox" name={path} defaultChecked={value === true} /> {label}</label>;
  }
  if (node.t === 'lines' && pick) {
    const on = new Set(Array.isArray(value) ? value : []);
    return (
      <fieldset className="mk-field" style={{ border: 0, padding: 0 }}>
        <legend className="mk-legend">{label}</legend>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 20px' }}>
          {Object.entries(pick).map(([v, l]) => <label key={v} className="mk-check"><input type="checkbox" name={path} value={v} defaultChecked={on.has(v)} /> {l}</label>)}
        </div>
      </fieldset>
    );
  }
  const text = node.t === 'lines' ? (Array.isArray(value) ? value.join('\n') : '') : value == null ? '' : String(value);
  return (
    <div className="mk-field">
      <label htmlFor={id(path)}>{label}{(node.opt || node.nul) && <span className="opt"> (optional)</span>}</label>
      {pick ? (
        <select id={id(path)} name={path} className="mk-select" defaultValue={text}>
          {(node.opt || node.nul) && !('' in pick) && <option value="">None</option>}
          {Object.entries(pick).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      ) : node.t === 'lines' || text.length > 80 ? (
        <textarea id={id(path)} name={path} className="mk-textarea" defaultValue={text} rows={node.t === 'lines' ? Math.max(3, text.split('\n').length + 1) : 5} />
      ) : (
        <input id={id(path)} name={path} className="mk-input" type={node.t === 'number' ? 'number' : 'text'} defaultValue={text} />
      )}
    </div>
  );
}

export default async function Edit({ params, searchParams }: { params: Promise<{ name: string; item: string }>; searchParams: Promise<{ error?: string; saved?: string }> }) {
  const [{ name, item }, q] = await Promise.all([params, searchParams]);
  if (!(await signedIn())) redirect('/login');
  if (!(name in collections)) notFound();
  const data = read(name);
  const list = Array.isArray(data) ? data : null;
  const index = item === 'new' && list ? -1 : Number(item);
  if (index !== -1 && (list ? !list[index] : index !== 0)) notFound();
  const value = index === -1 ? undefined : list ? list[index] : data;
  const node = shapeOf(list ?? [data]);
  const title = value && typeof value === 'object' && !Array.isArray(value) ? String(value.name ?? value.title ?? value.text ?? collections[name]) : `New ${collections[name].toLowerCase().replace(/s$/, '')}`;

  return (
    <section className="section tight">
      <div className="wrap" style={{ maxInlineSize: 860 }}>
        <Link href={`/app/content#${name}`} className="mk-btn text sm">← {collections[name]}</Link>
        <h1 className="mk-h h2" style={{ marginBlock: '12px 24px' }}>{title}</h1>
        {q.saved && <p className="mk-badge success" role="status" style={{ marginBlockEnd: 16 }}>Saved</p>}
        {q.error && <p className="mk-error" role="alert" style={{ marginBlockEnd: 16 }}>{q.error}</p>}
        <form action={saveItem.bind(null, name, index)}>
          <Field node={node} path="" name="" value={value} ch={choices(name)} />
          <button className="mk-btn" disabled={!canEdit}>Save</button>
        </form>
        {list && index !== -1 && canEdit && (
          <form action={deleteItem.bind(null, name, index)} className="card" style={{ marginBlockStart: 'var(--space-12)', display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
            <label className="mk-check" style={{ flex: 1 }}><input type="checkbox" required /> Yes, delete “{title}”. Pages that link to it will stop finding it.</label>
            <button className="mk-btn secondary sm">Delete</button>
          </form>
        )}
      </div>
    </section>
  );
}
