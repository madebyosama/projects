import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { ClosingBand, Cover } from '@/components/blocks';
import Video from '@/components/Video';
import { books, courses, history, when } from '@/content/library';
import { getCoach } from '@/content/coaches';

export const metadata: Metadata = {
  title: 'Workshops: Learn it live. Use it on Monday.',
  description: 'Live online workshops in leadership, personal growth and parenting, led by Mumkin coaches. Small groups, practical tools and a certificate.',
};

const years = [...new Set(history.map((h) => h.date.slice(0, 4)))].sort().reverse();

// One line per year, written from the sessions in workshop-history.json; add a line when a new year starts.
const milestones: Record<string, [string, string]> = {
  '2026': ['Raising accountable children.', 'The Mumkin Majlis for parents carries on into the new year.'],
  '2025': ['Families and careers.', 'Evenings on financially resilient families, career choices and children who lead.'],
  '2024': ['Parenting without guilt.', 'A workshop on anger, and on parenting without carrying guilt.'],
  '2023': ['For women and founders.', 'Workshops on decisions, self-care, procrastination and the habits behind entrepreneurs.'],
  '2022': ['Coaching comes to work.', 'The Corporate Majlis series: trust, psychological safety, credibility and team culture.'],
  '2021': ['37 sessions in one year.', 'Mumkin Majlis evenings on habits, anger, trust and leadership, most weeks of the year.'],
  '2020': ['Moving online.', 'Leading by Coaching begins, and guest coaches lead workshops for women, parents and teams.'],
  '2019': ['It starts with one room.', 'Empower Yourself to Succeed opens with its first introductory session.'],
};

export default function Courses() {
  return (
    <>
      <section className="ws-hero" aria-labelledby="ws-h">
        <div className="ws-hero-band"><img src="/images/mumkin/nayyer-flipchart.webp" alt="" /></div>
        <div className="ws-hero-paper">
          <div className="wrap ws-hero-grid">
            <div className="ws-hero-text">
              <h1 id="ws-h" className="mk-h display">Learn it live. Use it on <em>Monday</em>.</h1>
              <p className="lead">Small online workshops led by Mumkin coaches. Four Saturdays, practical tools and real conversations.</p>
              <a className="mk-btn" href="#list">See the workshops <Icon name="arrow" className="mk-flip" /></a>
            </div>
            {/* shortcut: PREVIEW ONLY, these are not Mumkin clients. Replace with organisations that have agreed to be shown before anything goes public. The logo files are git-ignored. */}
            <ul className="ws-hero-logos" aria-label="Organisations we have run workshops for">
              <li><img src="/images/sample-logos/logo1.svg" alt="Elm" /></li>
            <li><img src="/images/sample-logos/comsats.png" alt="COMSATS University Islamabad" /></li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section" id="list">
        <div className="wrap">
          <div className="learn-grid">
            {courses.map((c) => (
              <Link key={c.slug} href={`/workshops/${c.slug}#dates`} className="learn-card ws-card">
                <div className="media"><img className="mk-art photo" src={c.image} alt="" /></div>
                <div className="body">
                  <span className="ws-card-name">{c.title}</span>
                  <h3>{c.heading}</h3>
                  <div className="ws-card-book">
                    <span><b>Next group: dates soon</b>4 Saturdays · Live online</span>
                    <span className="mk-btn sm">Reserve a seat</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section" id="past" aria-labelledby="past-h">
        <div className="wrap">
          <h2 id="past-h" className="mk-h display">Our story, in sessions.</h2>
          <ol className="tl">
            {years.map((y) => {
              const list = history.filter((h) => h.date.startsWith(y));
              const m = milestones[y];
              // Lead with a Corporate Majlis talk when the year has one, else the latest recording.
              const lead = list.find((h) => h.video && h.kind === 'Corporate Majlis') ?? list.find((h) => h.video);
              return (
                <li key={y} className="tl-row">
                  <div>
                    <span className="tl-year">{y}</span>
                    {m && <><h3 className="tl-title">{m[0]}</h3><p className="tl-line">{m[1]}</p></>}
                    <details className="past-year">
                      <summary><span>{list.length} session{list.length > 1 ? 's' : ''}</span></summary>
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
                  </div>
                  {lead && <div className="tl-media"><Video id={lead.video} title={lead.title} /></div>}
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="wrap h-books">
          <div>
            <h2 className="mk-h h2 h-title">We write down what we learn.</h2>
            <p className="lead">Real coaching stories, from real sessions.</p>
            <Link className="arrow-link" href="/books">All books <Icon name="arrow" className="mk-flip" /></Link>
          </div>
          <div className="h-shelf">{books.map((b) => <Link key={b.slug} href={`/books/${b.slug}`}><Cover b={b} /></Link>)}</div>
        </div>
      </section>

      <ClosingBand title="Prefer one-to-one support?" text="A coach can help you put what you learn into practice." />
    </>
  );
}
