import { cms } from '@/lib/cms';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import { ClosingBand, CoachCard, Crumbs, SectionHead } from '@/components/blocks';

export const generateStaticParams = async () => (await cms()).services.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { getService } = await cms();
  const s = getService((await params).slug);
  return s ? { title: s.title, description: s.line } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { coachesIn, getService, services } = await cms();
  const s = getService((await params).slug);
  if (!s) notFound();
  const org = s.kind === 'organisations';
  const coaches = s.area ? coachesIn(s.area).slice(0, 3) : [];
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Crumbs items={[['Home', '/'], ['Services', '/services'], [s.title]]} />
          <p className="mk-eyebrow">{s.label}</p>
          <h1 className="mk-h display">{s.title}</h1>
          <p className="lead">{s.line}</p>
          <div className="fh-actions">
            {org
              ? <Link className="mk-btn lg" href="/for-business#consultation">Request a consultation <Icon name="arrow" className="mk-flip" /></Link>
              : <Link className="mk-btn lg" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>}
            <Link className="text-link" href="/contact">Ask a question</Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="prose">
            <p className="lead" style={{ marginBlockStart: 0 }}>{s.intro}</p>
            {s.quote && <blockquote className="pull">“{s.quote}”</blockquote>}
            {s.format && (
              <ul className="tags" aria-label="Format">{s.format.map((f) => <li key={f}><Icon name="check" />{f}</li>)}</ul>
            )}
          </div>
          <div className="stack-cards">
            {s.points.map((p) => (
              <div key={p.title} className="card">
                <h3>{p.title}</h3>
                <ul className="tick-list">{p.items.map((i) => <li key={i}><Icon name="check" />{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      {coaches.length > 0 && (
        <section className="section sky">
          <div className="wrap">
            <SectionHead title="Coaches who work on this" />
            <div className="coach-grid">{coaches.map((c) => <CoachCard key={c.slug} coach={c} />)}</div>
          </div>
        </section>
      )}
      <ClosingBand />
    </>
  );
}
