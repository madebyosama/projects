import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { areas, getArea } from '@/content/areas';
import { coachesIn } from '@/content/coaches';
import Icon from '@/components/Icon';
import { CoachCard, Crumbs, NotSure } from '@/components/blocks';
import Shorts, { shortsFor } from '@/components/Shorts';

export const instant = false; // all slugs prerendered below
export const generateStaticParams = () => areas.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArea((await params).slug);
  return a ? { title: a.name, description: `${a.heading} ${a.line}` } : {};
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArea((await params).slug);
  if (!a) notFound();
  const list = coachesIn(a.slug);
  const shorts = shortsFor((s) => s.areas.includes(a.slug));
  const others = areas.filter((x) => x.slug !== a.slug).slice(0, 4);

  return (
    <>
      <section className="page-hero sky">
        <div className="wrap split" style={{ alignItems: 'center' }}>
          <div>
            <Crumbs items={[['Home', '/'], ['Coaching', '/coaching'], [a.name]]} />
            <span className="mk-eyebrow">{a.name}</span>
            <h1 className="mk-h display">{a.heading}</h1>
            <p className="lead">{a.line}</p>
            <div className="btn-row">
              {a.forBusiness
                ? <Link className="mk-btn" href="/for-business#consultation">Request a consultation <Icon name="arrow" className="mk-flip" /></Link>
                : <a className="mk-btn" href="#coaches">Book a free call <Icon name="arrow" className="mk-flip" /></a>}
              <Link className="mk-btn secondary" href="/match">Find my coach</Link>
            </div>
          </div>
          <div>
            <h2 className="mk-h h3" style={{ marginBlockEnd: 16 }}>Does this sound like you?</h2>
            <ul className="sound-list">{a.situations.map((s) => <li key={s}><Icon name="chat" />{s}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <span className="mk-eyebrow">What changes</span>
          <h2 className="mk-h h2" style={{ marginBlock: '12px 32px' }}>What coaching can help you do</h2>
          <div className="card-grid">
            {a.outcomes.map((o, i) => (
              <div key={o} className="card"><span className="ic"><b style={{ font: '700 16px var(--font-heading)' }}>{i + 1}</b></span><h3>{o}</h3></div>
            ))}
          </div>
          {a.note && <p className="note"><Icon name="info" />{a.note}</p>}
        </div>
      </section>

      {shorts.length > 0 && (
        <section className="section tight" id="watch">
          <div className="wrap">
            <span className="mk-eyebrow">Watch</span>
            <h2 className="mk-h h2" style={{ marginBlock: '12px 24px' }}>A minute on {a.short.toLowerCase()}</h2>
            <Shorts list={shorts} />
          </div>
        </section>
      )}

      <section className="section sky" id="coaches">
        <div className="wrap">
          <h2 className="mk-h h2" style={{ marginBlockEnd: 32 }}>Coaches who work on this</h2>
          <div className="coach-grid">{list.map((c) => <CoachCard key={c.slug} coach={c} />)}</div>
          <div className="mt-12"><NotSure /></div>
        </div>
      </section>

      {a.related && (
        <section className="section tight">
          <div className="wrap">
            <h2 className="mk-h h3" style={{ marginBlockEnd: 24 }}>Keep going</h2>
            <div className="card-grid">
              {a.related.map((r) => (
                <Link key={r.href} href={r.href} className="card" style={{ textDecoration: 'none' }}>
                  <span className="ic"><Icon name={r.href.startsWith('/books') ? 'book' : r.href.startsWith('/workshops') ? 'users' : 'briefcase'} /></span>
                  <h3>{r.label}</h3><span className="arrow-link">Take a look <Icon name="arrow" className="mk-flip" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section tight" style={{ borderBlockStart: '1px solid var(--line)' }}>
        <div className="wrap">
          <h2 className="mk-h h3" style={{ marginBlockEnd: 24 }}>Other coaching areas</h2>
          <div className="card-grid four">
            {others.map((o) => (
              <Link key={o.slug} href={`/coaching/${o.slug}`} className="mk-area" style={{ inlineSize: 'auto' }}>
                <span className="ic"><Icon name={o.icon} size={22} /></span><h4>{o.name}</h4><p>{o.line}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
