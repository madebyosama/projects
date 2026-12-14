import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import DemoForm from '@/components/DemoForm';
import { Crumbs } from '@/components/blocks';
import { courses, getCourse } from '@/content/library';
import { getCoach } from '@/content/coaches';
import { getArea } from '@/content/areas';

export const instant = false; // all slugs prerendered below
export const generateStaticParams = () => courses.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCourse((await params).slug);
  return c ? { title: c.title, description: `${c.heading} ${c.forWho}` } : {};
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCourse((await params).slug);
  if (!c) notFound();
  const fac = c.facilitator ? getCoach(c.facilitator) : undefined;
  const area = getArea(c.area)!;

  return (
    <>
      <section className="page-hero sky">
        <div className="wrap split" style={{ alignItems: 'center' }}>
          <div>
            <Crumbs items={[['Home', '/'], ['Workshops', '/workshops'], [c.title]]} />
            <span className="mk-eyebrow">{c.title}</span>
            <h1 className="mk-h display">{c.heading}</h1>
            <p className="lead"><b>For:</b> {c.forWho}</p>
            <div className="badge-row">{c.format.map((f) => <span key={f} className="mk-badge plain">{f}</span>)}</div>
            <div className="btn-row"><a className="mk-btn" href="#dates">Get the next dates <Icon name="arrow" className="mk-flip" /></a></div>
            <p className="mk-cap" style={{ marginBlockStart: 12 }}>No payment now. We’ll email the dates and price.</p>
          </div>
          <div className="course-media"><span className={`mk-art ${c.art}`}><span className="t">{c.title}</span></span></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="mk-h h2">What you’ll learn</h2>
            {c.learn2 && <h3 className="mk-h h4" style={{ marginBlockStart: 16 }}>With yourself</h3>}
            <ul className="mk-outcomes">{c.learn.map((l) => <li key={l}><Icon name="check" />{l}</li>)}</ul>
            {c.learn2 && <><h3 className="mk-h h4" style={{ marginBlockStart: 24 }}>{c.learn2.title}</h3><ul className="mk-outcomes">{c.learn2.items.map((l) => <li key={l}><Icon name="check" />{l}</li>)}</ul></>}
            {c.changes && <><h2 className="mk-h h2 mt-12">What changes</h2><ul className="tick-list" style={{ marginBlockStart: 16 }}>{c.changes.map((l) => <li key={l}><Icon name="spark" />{l}</li>)}</ul></>}
          </div>
          <div style={{ display: 'grid', gap: 24 }}>
            <div className="card">
              <h3>Format</h3>
              <table className="facts-table"><tbody>
                {c.format.map((f, i) => <tr key={f}><th scope="row">{['Length', 'When', 'Includes'][i]}</th><td>{f}</td></tr>)}
                <tr><th scope="row">Price</th><td>PKR 00,000 · SAR 000</td></tr>
                <tr><th scope="row">Next start</th><td>Dates coming soon</td></tr>
              </tbody></table>
            </div>
            {fac && (
              <Link href={`/coaches/${fac.slug}`} className="card" style={{ display: 'flex', gap: 16, alignItems: 'center', textDecoration: 'none' }}>
                <img src={fac.photo} alt="" style={{ inlineSize: 64, blockSize: 64, borderRadius: '50%', objectFit: 'cover' }} />
                <span><span className="mk-cap" style={{ display: 'block' }}>Your facilitator</span><b style={{ color: 'var(--heading)' }}>{fac.name}</b><span className="mk-muted" style={{ display: 'block', fontSize: 14 }}>{fac.headline}</span></span>
              </Link>
            )}
            <Link href={`/coaching/${area.slug}`} className="card" style={{ textDecoration: 'none' }}>
              <span className="ic"><Icon name={area.icon} /></span><h3>Want one-to-one help?</h3><p>See coaches for {area.name.toLowerCase()}.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="section sky" id="dates" style={{ scrollMarginBlockStart: 80 }}>
        <div className="wrap" style={{ maxInlineSize: 880 }}>
          <span className="mk-eyebrow">Register interest</span>
          <h2 className="mk-h h2" style={{ marginBlock: '12px 24px' }}>Get the next dates for {c.title}</h2>
          <DemoForm id="interest" submit="Get the next dates" success="You’re on the list. We’ll email you the dates, price and how to pay before the next batch starts."
            under="No payment now. We’ll email the dates and price."
            fields={[
              { name: 'name', label: 'Full name', autoComplete: 'name' },
              { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
              { name: 'phone', label: 'Phone or WhatsApp', type: 'tel', optional: true, autoComplete: 'tel' },
              { name: 'country', label: 'Country', type: 'select', options: ['Pakistan', 'Saudi Arabia', 'Another country'] },
              { name: 'org', label: 'Registering for my organisation?', type: 'select', options: ['No, just me', 'Yes, for my organisation'], full: true },
            ]} />
        </div>
      </section>
    </>
  );
}
