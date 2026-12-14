import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { coaches, getCoach } from '@/content/coaches';
import { areas } from '@/content/areas';
import { books, courses, quotes } from '@/content/library';
import Icon from '@/components/Icon';
import SlotPicker from '@/components/SlotPicker';
import Video from '@/components/Video';
import Shorts, { shortsFor } from '@/components/Shorts';
import Carousel from '@/components/Carousel';
import { site } from '@/content/site';
import { CoachCard, CoachFacts, Crumbs, Portrait } from '@/components/blocks';

// All slugs are prerendered from generateStaticParams, so a blocking shell costs nothing here.
export const instant = false;
export const generateStaticParams = () => coaches.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCoach((await params).slug);
  return c ? { title: `${c.name}, ${c.headline}`, description: `${c.name} helps ${c.who.charAt(0).toLowerCase() + c.who.slice(1)} Book a free first conversation.` } : {};
}

export default async function CoachPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCoach((await params).slug);
  if (!c) notFound();
  const first = c.name.split(' ')[c.name.startsWith('Syeda') ? 1 : 0];
  const myAreas = c.areas.map((s) => areas.find((a) => a.slug === s)!);
  const myBooks = books.filter((b) => b.authorSlug === c.slug);
  const myVideos = site.videos.filter((v) => v.coaches.includes(c.slug));
  const myShorts = shortsFor((s) => s.coaches.includes(c.slug), 8);
  const myCourses = courses.filter((x) => x.facilitator === c.slug);
  const myQuotes = quotes.filter((q) => q.coaches.includes(c.slug));
  const others = coaches.filter((x) => x.slug !== c.slug);
  const similar = [...others.filter((x) => x.areas.some((a) => c.areas.includes(a))), ...others].filter((x, i, arr) => arr.indexOf(x) === i).slice(0, 3);

  return (
    <>
      <section className="profile-hero">
        <div className="wrap">
          <Crumbs items={[['Home', '/'], ['Our coaches', '/coaches'], [c.name]]} />
          <div className="mk-profile" style={{ marginBlockStart: 24 }}>
            <div className="mk-arch"><Portrait coach={c} /></div>
            <div className="info">
              <span className="mk-eyebrow">{c.headline}</span>
              <h1 className="mk-h display" style={{ marginBlockStart: 12 }}>{c.name}</h1>
              <p className="who">I help {c.who.charAt(0).toLowerCase() + c.who.slice(1)}</p>
              <div className="meta">
                <span className="mk-badge plain"><Icon name="shield" /> Credential check in progress</span>
              </div>
              <div style={{ marginBlockStart: 12 }}><CoachFacts coach={c} /></div>
              <div className="btn-row" style={{ marginBlockStart: 24 }}>
                <a className="mk-btn" href="#book">Book a free call <Icon name="arrow" className="mk-flip" /></a>
                <span className="mk-from">Sessions from<b>PKR 00,000</b></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="profile-tabs">
        <div className="wrap">
          <nav className="mk-tabs" aria-label="On this page">
            <a href="#about">About</a><a href="#areas">Areas</a><a href="#training">Training</a><a href="#sessions">How sessions work</a>
            {myQuotes.length > 0 && <a href="#reviews">Client words</a>}
            {(myVideos.length > 0 || myShorts.length > 0) && <a href="#videos">Videos</a>}
            {(myBooks.length > 0 || myCourses.length > 0) && <a href="#learn">Books and workshops</a>}
            <a href="#book">Availability</a>
          </nav>
        </div>
      </div>

      <div className="wrap section" style={{ paddingBlockStart: 'var(--space-12)' }}>
        <div className="profile-body">
          <div>
            <section id="about" className="prose">
              <h2 className="mk-h h2">About {first}</h2>
              <p>{c.bio}</p>
              <p className="mk-cap">Profile draft, waiting for {first}’s approval.</p>
            </section>
            <section id="areas">
              <h2 className="mk-h h2">What {first} coaches on</h2>
              <div className="card-grid">
                {myAreas.map((a) => (
                  <Link key={a.slug} href={`/coaching/${a.slug}`} className="mk-area" style={{ inlineSize: 'auto' }}>
                    <span className="ic"><Icon name={a.icon} size={22} /></span><h4>{a.name}</h4><p>{a.line}</p>
                  </Link>
                ))}
              </div>
            </section>
            {(myVideos.length > 0 || myShorts.length > 0) && (
              <section id="videos">
                <h2 className="mk-h h2">Watch {first} coach</h2>
                {myShorts.length > 0 && <Shorts list={myShorts} />}
                {myVideos.length > 0 && (() => {
                  const items = myVideos.map((v) => <Video key={v.id} {...v} by={v.coaches.length > 1 ? `With ${v.coaches.filter((s) => s !== c.slug).map((s) => getCoach(s)?.name).join(' and ')}` : ''} />);
                  return myVideos.length > 2
                    ? <div style={{ marginBlockStart: myShorts.length ? 32 : 0 }}><Carousel label={`Videos with ${first}`} className="wide">{items}</Carousel></div>
                    : <div className="video-grid two" style={{ marginBlockStart: myShorts.length ? 32 : 0 }}>{items}</div>;
                })()}
              </section>
            )}
            <section id="training">
              <h2 className="mk-h h2">Training and experience</h2>
              {c.training.length ? (
                <ul className="tick-list">{c.training.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
              ) : <p className="mk-muted">Training details are being confirmed with {first}.</p>}
              {c.linkedin && <p style={{ marginBlockStart: 16 }}><a className="arrow-link" href={c.linkedin}><Icon name="linkedin" /> LinkedIn profile</a></p>}
            </section>
            <section id="sessions">
              <h2 className="mk-h h2">How sessions work</h2>
              <table className="facts-table">
                <tbody>
                  <tr><th scope="row">First conversation</th><td>Free, about 20 minutes, no commitment</td></tr>
                  <tr><th scope="row">Sessions</th><td>60 minutes, every two weeks, weekly or twice a week</td></tr>
                  <tr><th scope="row">Usual length</th><td>About 16 weeks, with the option to continue</td></tr>
                  <tr><th scope="row">Meets</th><td>{c.formats.join(', ')}{c.city ? ` · ${c.city}` : ''}</td></tr>
                  <tr><th scope="row">Languages</th><td>{c.languages.join(', ')}</td></tr>
                  <tr><th scope="row">Price</th><td>PKR 00,000 or SAR 000 per session</td></tr>
                  <tr><th scope="row">Payment</th><td>Bank transfer after you choose a time</td></tr>
                </tbody>
              </table>
            </section>
            {myQuotes.length > 0 && (
              <section id="reviews">
                <h2 className="mk-h h2">In a client’s words</h2>
                {myQuotes.map((q) => (
                  <figure key={q.name} className="mk-quote" style={{ margin: 0 }}>
                    <blockquote>{q.text}</blockquote>
                    <figcaption className="mk-who"><span className="av" aria-hidden="true">AS</span><span><b>{q.name}</b><span className="mk-muted">{q.role}</span></span></figcaption>
                  </figure>
                ))}
              </section>
            )}
            {(myBooks.length > 0 || myCourses.length > 0) && (
              <section id="learn">
                <h2 className="mk-h h2">Books and workshops by {first}</h2>
                <div className="card-grid">
                  {myCourses.map((x) => (
                    <Link key={x.slug} href={`/workshops/${x.slug}`} className="card" style={{ textDecoration: 'none' }}>
                      <span className="ic"><Icon name="users" /></span><h3>{x.title}</h3><p>Workshop · 4 Saturdays · Online</p>
                    </Link>
                  ))}
                  {myBooks.map((b) => (
                    <Link key={b.slug} href={`/books/${b.slug}`} className="card" style={{ textDecoration: 'none' }}>
                      <span className="ic"><Icon name="book" /></span><h3>{b.title}</h3><p>Book{b.language === 'Urdu' ? ' · Urdu' : ''}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
          <aside className="book-panel" aria-label="Book a session">
            <SlotPicker slug={c.slug} />
          </aside>
        </div>
      </div>

      <section className="section sky">
        <div className="wrap">
          <h2 className="mk-h h2" style={{ marginBlockEnd: 32 }}>More coaches like {first}</h2>
          <div className="coach-grid">{similar.map((x) => <CoachCard key={x.slug} coach={x} />)}</div>
        </div>
      </section>
    </>
  );
}
