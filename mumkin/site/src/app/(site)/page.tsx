import { cms } from '@/lib/cms';
import Link from 'next/link';

import { areas } from '@/content/areas';

import Icon from '@/components/Icon';
import { AreaTile, ClosingBand, CoachCard } from '@/components/blocks';

// Layout follows Figma "Home" (node 2-2) section by section.
export default async function Home() {
  const { books, coaches, courses, getCoach, quotes } = await cms();
  const featured = ['nayyer-abdul-rab', 'muhammad-umair-akram', 'hina-farhan'].map((s) => getCoach(s)!);
  return (
    <>
      <section className="fh-hero">
        <div className="wrap fh-hero-grid">
          <div className="fh-stack">
            <p className="mk-eyebrow">Coaching in Islamabad, Riyadh and online</p>
            <h1 className="mk-h display">Find the right coach for what you are facing</h1>
            <p className="lead">Coaches for leaders, professionals, parents and teams. Answer 6 quick questions and get your top 3 coaches.</p>
            <div className="fh-actions">
              <Link className="mk-btn lg" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>
              <Link className="text-link" href="/coaches">Or browse all coaches</Link>
            </div>
            <ul className="tags">
              <li><Icon name="check" />Free 20-min discovery call</li>
              <li><Icon name="check" />Pakistan and Saudi time zones</li>
              <li><Icon name="check" />Online or in person</li>
            </ul>
          </div>
          <img className="fh-photo" src="/images/scenes/one-to-one.webp" alt="A coach and a client in a one-to-one session" />
        </div>
      </section>

      <section className="fh-figures" aria-label="Mumkin in numbers">
        <div className="wrap">
          <p><b>{coaches.length}</b>coaches</p>
          <p><b>{areas.length}</b>coaching areas</p>
          <p><b>2</b>cities, plus online</p>
          <p><b>{books.length}</b>books by Mumkin coaches</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="mk-h h2 sec-title">What would you like help with?</h2>
          <div className="area-grid">{areas.map((a) => <AreaTile key={a.slug} area={a} />)}</div>
        </div>
      </section>

      <section className="section sky">
        <div className="wrap">
          <h2 className="mk-h h2 sec-title">How it works</h2>
          <ol className="steps3">
            <li><h3>Answer 6 quick questions</h3><p>About 90 seconds. No account needed.</p></li>
            <li><h3>See your top 3 coaches</h3><p>Matched on your goal, language and format.</p></li>
            <li><h3>Book a free discovery call</h3><p>Then book paid sessions and pay by bank transfer.</p></li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-row">
            <h2 className="mk-h h2">Meet some of our coaches</h2>
            <Link className="text-link" href="/coaches">See all coaches</Link>
          </div>
          <div className="coach-grid">{featured.map((c) => <CoachCard key={c.slug} coach={c} />)}</div>
        </div>
      </section>

      <section className="org-band">
        <div className="wrap org-grid">
          <div className="fh-stack tight">
            <h2 className="mk-h h2">Coaching for your team</h2>
            <p className="lead">Leadership and team coaching, workshops and assessments for organisations in Pakistan and Saudi Arabia.</p>
            <ul className="tags">
              <li>Engage Smart</li><li>Lead SMART</li><li>Stakeholder Centered Coaching</li><li>EQ-i 2.0 assessment</li>
            </ul>
            <Link className="mk-btn secondary" href="/for-business">Coaching for organisations <Icon name="arrow" className="mk-flip" /></Link>
          </div>
          <img src="/images/scenes/team-table.webp" alt="A leadership team in a coaching session" loading="lazy" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="mk-h h2 sec-title">What clients say</h2>
          <div className="story-grid">
            {quotes.slice(0, 3).map((q) => (
              <figure key={q.name} className="story">
                <span className="av" aria-hidden="true">{q.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
                <blockquote>“{q.text}”</blockquote>
                <figcaption>{q.name}, {q.role.toLowerCase()}{q.coaches.length ? ` · coached by ${q.coaches.map((s) => getCoach(s)!.name.split(' ')[0]).join(' and ')}` : ''}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section sky">
        <div className="wrap learn2">
          <div className="learn-tile">
            <span className={`mk-art ${courses[0].art} thumb`} aria-hidden="true" />
            <div>
              <h2>Courses</h2>
              <p>{courses.map((c) => c.title).join(', ')}</p>
              <Link className="text-link" href="/courses">See courses</Link>
            </div>
          </div>
          <div className="learn-tile">
            <span className="mk-cover thumb" aria-hidden="true"><span className="title">{books[0].title}</span></span>
            <div>
              <h2>Books</h2>
              <p>{books.length} books by Mumkin coaches, in English and Urdu</p>
              <Link className="text-link" href="/books">See books</Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
