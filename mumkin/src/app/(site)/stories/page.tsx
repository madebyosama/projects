import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { ClosingBand, PageHero } from '@/components/blocks';
import { quotes } from '@/content/library';
import { getCoach } from '@/content/coaches';

export const metadata: Metadata = {
  title: 'Client Stories | What Coaching with Mumkin Changed',
  description: 'Read what clients say about coaching and workshops with Mumkin, in their own words.',
};

export default function Stories() {
  return (
    <>
      <PageHero eyebrow="Client stories" title="In their own words" text="Every story here comes from a real Mumkin client, shared with their permission." />
      <section className="section">
        <div className="wrap quote-grid">
          {quotes.map((q) => (
            <figure key={q.name} className="mk-quote" style={{ margin: 0 }}>
              <blockquote>{q.text}</blockquote>
              <figcaption className="mk-who">
                <span className="av" aria-hidden="true">AS</span>
                <span><b>{q.name}</b><span className="mk-muted">{q.role}, coached by {q.coaches.map((s, i) => <span key={s}>{i ? ' and ' : ''}<Link href={`/coaches/${s}`}>{getCoach(s)!.name}</Link></span>)}</span></span>
              </figcaption>
            </figure>
          ))}
          <div className="quote-side">
            <h2 className="mk-h h4">More stories are on the way.</h2>
            <p>We’re asking clients who finished a coaching cycle what changed for them, and whether we may share it. Only real words, with permission, appear here.</p>
            <Link className="arrow-link" href="/coaches">Meet the coaches <Icon name="arrow" className="mk-flip" /></Link>
          </div>
        </div>
      </section>
      <ClosingBand />
    </>
  );
}
