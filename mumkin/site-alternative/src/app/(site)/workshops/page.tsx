import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { ClosingBand, PageHero } from '@/components/blocks';
import { courses, history, when } from '@/content/library';
import { getCoach } from '@/content/coaches';
import Video from '@/components/Video';

export const metadata: Metadata = {
  title: 'Online Coaching Workshops',
  description: 'Live online workshops in leadership, personal growth and parenting, led by Mumkin coaches. Small groups, practical tools and a certificate.',
};

const years = [...new Set(history.map((h) => h.date.slice(0, 4)))].sort().reverse();

export default function Courses() {
  return (
    <>
      <PageHero eyebrow="Workshops" title="Learn the skills, with a coach in the room."
        text="Live online workshops that give you practical tools you can use the same week. Each runs on Saturdays over four weeks, with a certificate when you finish." />
      <section className="section">
        <div className="wrap">
          <div className="learn-grid">
            {courses.map((c) => (
              <Link key={c.slug} href={`/workshops/${c.slug}`} className="learn-card">
                <div className="media"><img className="mk-art photo" src={c.image} alt="" /></div>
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
          <p className="note"><Icon name="info" />Training a whole team? We run these workshops for organisations too. <Link href="/for-business#consultation">Request a consultation</Link></p>
        </div>
      </section>
      <section className="section sky" id="past">
        <div className="wrap">
          <span className="mk-eyebrow">Since 2019</span>
          <h2 className="mk-h h2" style={{ marginBlock: '12px 8px' }}>Past workshops</h2>
          <p className="lead" style={{ marginBlockEnd: 32 }}>{history.length} free workshops, Mumkin Majlis evenings and introductory sessions. {history.filter((h) => h.video).length} have a recording you can watch here.</p>
          {years.map((y, i) => {
            const list = history.filter((h) => h.date.startsWith(y));
            return (
              <details key={y} className="past-year" open={i === 0}>
                <summary><b>{y}</b><span>{list.length} session{list.length > 1 ? 's' : ''}</span></summary>
                <ul>
                  {list.map((h) => {
                    const by = [...h.coaches.map((s) => getCoach(s)?.name), h.presenters].filter(Boolean).join(', ');
                    return (
                      <li key={h.date + h.title}>
                        <time dateTime={h.date}>{when(h.date)}</time>
                        <div>
                          <b>{h.title}</b>
                          <span className="mk-muted">{h.kind}{by ? ` · ${by}` : ''}</span>
                          {h.video && <details className="watch"><summary><Icon name="play" className="solid" /> Watch the recording</summary><Video id={h.video} title="" /></details>}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </details>
            );
          })}
        </div>
      </section>
      <ClosingBand title="Prefer one-to-one support?" text="A coach can help you put what you learn into practice. Your first conversation is free." />
    </>
  );
}
