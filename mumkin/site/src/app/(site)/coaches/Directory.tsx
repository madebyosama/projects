'use client';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import type { Coach } from '@/content/coaches';
import { areas } from '@/content/areas';
import Icon from '@/components/Icon';
import { CoachCard, NotSure, Portrait } from '@/components/blocks';

type Key = 'area' | 'where' | 'lang' | 'avail' | 'gender';
const groups: { key: Key; title: string; options: { value: string; label: string; test: (c: Coach) => boolean }[] }[] = [
  { key: 'area', title: 'Coaching area', options: areas.map((a) => ({ value: a.slug, label: a.short, test: (c) => c.areas.includes(a.slug) })) },
  { key: 'where', title: 'Session format', options: [
    { value: 'online', label: 'Online (video call)', test: (c) => c.formats.includes('Online') },
    { value: 'islamabad', label: 'In person, Islamabad', test: (c) => c.city === 'Islamabad' && c.formats.includes('In person') },
    { value: 'riyadh', label: 'In person, Riyadh', test: (c) => c.city === 'Riyadh' && c.formats.includes('In person') },
  ] },
  { key: 'lang', title: 'Language', options: ['English', 'Urdu', 'Arabic'].map((l) => ({ value: l.toLowerCase(), label: l, test: (c) => c.languages.includes(l) })) },
  // shortcut: weeks are fixed to the sample calendar (week of 14 Dec 2026); compute from today once times come from the CMS
  { key: 'avail', title: 'Availability', options: [
    { value: 'this-week', label: 'This week', test: (c) => when(c.nextFree) < when('Mon 22 Dec, 0:00 am') },
    { value: 'next-week', label: 'Next week', test: (c) => when(c.nextFree) < when('Mon 29 Dec, 0:00 am') },
  ] },
  { key: 'gender', title: 'Coach gender (optional)', options: [
    { value: 'woman', label: 'Woman', test: (c) => c.gender === 'woman' },
    { value: 'man', label: 'Man', test: (c) => c.gender === 'man' },
  ] },
];

const months: Record<string, number> = { Dec: 12, Jan: 13 };
// Sample "next free" text like "Tue 16 Dec, 4:00 pm" -> sortable number.
function when(s: string) {
  const m = s.match(/(\d+) (\w+), (\d+):(\d+) (am|pm)/);
  if (!m) return Infinity;
  const h = (+m[3] % 12) + (m[5] === 'pm' ? 12 : 0);
  return (months[m[2]] ?? 99) * 1e6 + +m[1] * 1e4 + h * 100 + +m[4];
}

export default function Directory({ intro, coaches }: { intro: React.ReactNode; coaches: Coach[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [sheet, setSheet] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);
  // rAF: the table only exists after React commits the state change
  const showTable = () => { setShowCompare(true); requestAnimationFrame(() => { const t = document.getElementById('compare'); t?.scrollIntoView({ block: 'start' }); t?.focus({ preventScroll: true }); }); };
  const [more, setMore] = useState(false);

  const q = params.get('q') ?? '';
  const sort = params.get('sort') ?? 'soonest';
  const sel = (k: Key) => params.getAll(k);

  const update = (fn: (p: URLSearchParams) => void) => {
    const p = new URLSearchParams(params.toString());
    fn(p);
    router.replace(`${pathname}${p.toString() ? `?${p}` : ''}`, { scroll: false });
  };
  const toggle = (k: Key, v: string) => update((p) => {
    const cur = p.getAll(k);
    p.delete(k);
    (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]).forEach((x) => p.append(k, x));
  });
  const clearAll = () => update((p) => { groups.forEach((g) => p.delete(g.key)); p.delete('q'); });

  // Within a group: any option matches (OR). Across groups: all must match (AND).
  const matches = (c: Coach, skip?: Key) =>
    groups.every((g) => g.key === skip || !sel(g.key).length || g.options.some((o) => sel(g.key).includes(o.value) && o.test(c))) &&
    (!q || `${c.name} ${c.headline} ${c.who} ${c.areas.join(' ')}`.toLowerCase().includes(q.toLowerCase()));

  const list = useMemo(() => {
    const r = coaches.filter((c) => matches(c));
    return sort === 'name' ? r.sort((a, b) => a.name.localeCompare(b.name)) : r.sort((a, b) => when(a.nextFree) - when(b.nextFree));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const active = groups.flatMap((g) => sel(g.key).map((v) => ({ g, o: g.options.find((o) => o.value === v) })).filter((x) => x.o));
  const pick = (slug: string) => setPicked((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : p.length < 3 ? [...p, slug] : p));
  const compared = picked.map((s) => coaches.find((c) => c.slug === s)!);

  return (
    <>
      <section className="page-hero"><div className="wrap">
      {intro}
      <div className="dir-hero-row">
        <div className="mk-search">
          <Icon name="search" />
          <label className="sr-only" htmlFor="q">Search coaches</label>
          <input id="q" className="mk-input" type="search" placeholder="Search by name, topic or keyword" defaultValue={q}
            onChange={(e) => update((p) => (e.target.value ? p.set('q', e.target.value) : p.delete('q')))} />
        </div>
        <p style={{ margin: 0 }}>Not sure who to choose? <Link href="/match" className="text-link">Find my coach</Link></p>
      </div>
      </div></section>
      <div className="wrap">

      <div className="section tight" style={{ paddingBlockEnd: 0 }}>
        <div className="dir">
          {sheet && <div className="scrim" onClick={() => setSheet(false)} />}
          <aside className={`mk-drawer ${sheet ? 'open' : ''}`} aria-label="Filters" role={sheet ? 'dialog' : undefined} aria-modal={sheet || undefined}>
            <div className="drawer-head">
              <h2>Filters</h2>
              <span style={{ display: 'flex', gap: 16 }}>
                {active.length > 0 && <button onClick={clearAll}>Clear all</button>}
                {sheet && <button onClick={() => setSheet(false)}>Close</button>}
              </span>
            </div>
            {groups.map((g) => (
              <fieldset key={g.key}>
                <legend className="mk-legend">{g.title}</legend>
                {g.options.map((o) => {
                  const n = coaches.filter((c) => matches(c, g.key) && o.test(c)).length;
                  return (
                    <label key={o.value} className="mk-check">
                      <input type="checkbox" checked={sel(g.key).includes(o.value)} onChange={() => toggle(g.key, o.value)} />
                      {o.label}<span className="n">{n}</span>
                    </label>
                  );
                })}
              </fieldset>
            ))}
            <p className="mk-cap">Languages and formats are samples until each coach confirms them.</p>
            <div className="sheet-foot"><button className="mk-btn block" onClick={() => setSheet(false)}>Show {list.length} coaches</button></div>
          </aside>

          <div>
            <div className="results-bar">
              <p className="mk-results" aria-live="polite" style={{ margin: 0 }}>Showing <b>{list.length}</b> of {coaches.length} coaches</p>
              <div style={{ display: 'flex', gap: 12 }}>
                <button className="mk-btn secondary sm filter-open" onClick={() => setSheet(true)}><Icon name="filter" /> Filters{active.length ? ` (${active.length})` : ''}</button>
                <label className="sr-only" htmlFor="sort">Sort</label>
                <select id="sort" className="mk-select" value={sort} onChange={(e) => update((p) => p.set('sort', e.target.value))}>
                  <option value="soonest">Sort: Next available</option>
                  <option value="name">Sort: Name A to Z</option>
                </select>
              </div>
            </div>
            {active.length > 0 && (
              <div className="active-chips">
                {active.map(({ g, o }) => (
                  <button key={g.key + o!.value} className="mk-chip" aria-pressed="true" onClick={() => toggle(g.key, o!.value)} aria-label={`Remove ${o!.label}`}>
                    {o!.label} <Icon name="close" size={14} />
                  </button>
                ))}
              </div>
            )}

            {list.length ? (
              <div className="coach-grid two">
                {(more ? list : list.slice(0, 6)).map((c) => (
                  <CoachCard key={c.slug} coach={c} compare={
                    <label className="mk-compare-toggle">
                      <input type="checkbox" checked={picked.includes(c.slug)} disabled={!picked.includes(c.slug) && picked.length >= 3} onChange={() => pick(c.slug)} /> Compare
                    </label>
                  } />
                ))}
              </div>
            ) : (
              <div className="mk-empty">
                <div className="ill" />
                <h4>No coaches match those filters</h4>
                <p>Try removing one, or let Find my match suggest someone.</p>
                <div className="btn-row center" style={{ marginBlockStart: 8 }}>
                  <button className="mk-btn secondary" onClick={clearAll}>Clear all filters</button>
                  <Link className="mk-btn" href="/match">Find my coach</Link>
                </div>
              </div>
            )}

            {!more && list.length > 6 && (
              <p className="center" style={{ marginBlockStart: 24 }}><button className="mk-btn secondary" onClick={() => setMore(true)}>Show more coaches</button></p>
            )}

            {picked.length > 0 && (
              <div className="mk-tray compare-tray" role="region" aria-label="Compare coaches">
                <span>{picked.length} {picked.length === 1 ? 'coach' : 'coaches'} selected to compare (up to 3)</span>
                <span style={{ display: 'flex', gap: 12 }}>
                  <button className="linkbtn" style={{ color: '#fff' }} onClick={() => { setPicked([]); setShowCompare(false); }}>Clear</button>
                  <button className="mk-btn secondary sm" disabled={picked.length < 2} onClick={showTable}>Compare coaches</button>
                </span>
              </div>
            )}

            {showCompare && compared.length > 1 && (
              <div id="compare" className="compare-table-wrap" tabIndex={-1} aria-label="Coach comparison" role="region">
                <table className="mk-compare">
                  <thead>
                    <tr><th scope="col"><span className="sr-only">Detail</span></th>
                      {compared.map((c) => (
                        <th key={c.slug} scope="col"><div className="head"><Portrait coach={c} /><Link href={`/coaches/${c.slug}`}>{c.name}</Link></div></th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {([
                      ['Focus', (c: Coach) => c.headline],
                      ['Helps', (c: Coach) => c.who],
                      ['Areas', (c: Coach) => c.areas.map((s) => areas.find((a) => a.slug === s)!.short).join(', ')],
                      ['Based in', (c: Coach) => c.city ?? 'To confirm'],
                      ['Meets', (c: Coach) => c.formats.join(', ')],
                      ['Languages', (c: Coach) => c.languages.join(', ')],
                      ['Next free call', (c: Coach) => c.nextFree],
                      ['Sessions from', () => 'PKR 00,000'],
                    ] as const).map(([label, fn]) => (
                      <tr key={label}><th scope="row">{label}</th>{compared.map((c) => <td key={c.slug}>{fn(c)}</td>)}</tr>
                    ))}
                    <tr><th scope="row"><span className="sr-only">Book</span></th>
                      {compared.map((c) => <td key={c.slug}><Link className="mk-btn sm" href={`/coaches/${c.slug}#book`}>Book a free call</Link></td>)}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="section tight"><NotSure /></div>
      </div>
    </>
  );
}
