import { cms } from '@/lib/cms';
import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { ClosingBand, PageHero } from '@/components/blocks';

export const metadata: Metadata = {
  title: 'Online Coaching Courses & Workshops',
  description: 'Live online courses in leadership, personal growth and parenting, led by Mumkin coaches. Small groups, practical tools and a certificate.',
};

export default async function Courses() {
  const { courses } = await cms();
  return (
    <>
      <PageHero eyebrow="Courses" title="Learn the skills, with a coach in the room."
        text="Live online courses that give you practical tools you can use the same week. Each runs on Saturdays over four weeks, with a certificate when you finish." />
      <section className="section">
        <div className="wrap">
          <div className="learn-grid">
            {courses.map((c) => (
              <Link key={c.slug} href={`/courses/${c.slug}`} className="learn-card">
                <div className="media"><span className={`mk-art ${c.art}`}><span className="t">{c.title}</span></span></div>
                <div className="body">
                  <span className="kind">4 Saturdays · Live online · Certificate</span>
                  <h3>{c.heading}</h3>
                  <p><b style={{ color: 'var(--ink)' }}>For:</b> {c.forWho}</p>
                  <span className="mk-cap">Next start: dates coming soon</span>
                  <span className="arrow-link" style={{ marginBlockStart: 8 }}>See what’s included <Icon name="arrow" className="mk-flip" /></span>
                </div>
              </Link>
            ))}
          </div>
          <p className="note"><Icon name="info" />Training a whole team? We run these courses for organisations too. <Link href="/for-business#consultation">Request a consultation</Link></p>
        </div>
      </section>
      <ClosingBand title="Prefer one-to-one support?" text="A coach can help you put what you learn into practice. Your first conversation is free." />
    </>
  );
}
