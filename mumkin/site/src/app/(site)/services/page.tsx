import { cms } from '@/lib/cms';
import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { ClosingBand, PageHero, SectionHead } from '@/components/blocks';

export const metadata: Metadata = {
  title: 'Services, Workshops and Assessments',
  description: 'Mumkin’s coaching programmes, workshops and assessments for organisations and individuals.',
};

export default async function Services() {
  const { services } = await cms();
  const group = (kind: 'organisations' | 'individuals') => services.filter((s) => s.kind === kind);
  return (
    <>
      <PageHero title="Services" text="Coaching programmes, workshops and assessments, for organisations and for individuals." />
      {([['organisations', 'For organisations', 'Leadership, team and culture programmes, run online or on site.'],
         ['individuals', 'For individuals', 'Workshops and specialist coaching for your life and career.']] as const).map(([k, title, text], i) => (
        <section key={k} className={`section${i ? ' sky' : ''}`}>
          <div className="wrap">
            <SectionHead title={title} text={text} />
            <div className="card-grid">
              {group(k).map((s) => (
                <Link key={s.slug} className="card link-card" href={`/services/${s.slug}`}>
                  <span className="kind">{s.label}</span><h3>{s.title}</h3><p>{s.line}</p>
                  <span className="go">Learn more <Icon name="arrow" className="mk-flip" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      <ClosingBand />
    </>
  );
}
