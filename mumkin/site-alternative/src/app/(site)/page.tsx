import Link from 'next/link';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { coaches, getCoach, coachesIn } from '@/content/coaches';
import { areas } from '@/content/areas';
import { books, courses, quotes } from '@/content/library';
import Icon from '@/components/Icon';
import Video from '@/components/Video';
import FlipIn from '@/components/FlipIn';
import Shorts, { shortsFor } from '@/components/Shorts';
import { site } from '@/content/site';
import { takeTurns } from '@/lib/turns';
import { AreaTile, ClosingBand, Cover, SectionHead } from '@/components/blocks';
// Hero concepts A–D are saved in components/hero-examples and hidden; uncomment this import and <HeroExamples /> below to show them again.
// import HeroExamples from '@/components/hero-examples';
import ConceptE from '@/components/hero-examples/concept-e/ConceptE'; // video hero, shown above the current one for review

// A different coach (with a photo) on each page load; the rest of the page stays prerendered.
const pickHero = () => { const withPhoto = coaches.filter((c) => c.photo); return withPhoto[Math.floor(Math.random() * withPhoto.length)]; };
async function HeroCoach() {
  await connection();
  const hero = pickHero();
  return (
    <>
      <div className="mk-arch"><img src={hero.photo} alt={`${hero.name}, ${hero.headline.toLowerCase()}`} /></div>
      <FlipIn className="floater">
        <b style={{ display: 'block', font: '700 15px/20px var(--font-heading)', color: 'var(--heading)' }}>{hero.name}</b>
        <span className="mk-muted">{hero.headline}{hero.city ? ` · ${hero.city}` : ''}</span>
        <div className="mk-next" style={{ marginTop: 6 }}><Icon name="calendar" /> Next free call: {hero.nextFree}</div>
      </FlipIn>
    </>
  );
}

export default function Home() {
  const featured = ['muhammad-umair-akram', 'saad-haque', 'faisal-yasin-khan', 'nayyer-abdul-rab'].map((s) => getCoach(s)!);
  const q = quotes[0];
  const jte = books[0];

  return (
    <>
      {/* <HeroExamples /> */}
      <ConceptE />
      <section className="home-hero">
        <div className="wrap">
          <div className="mk-hero mk-ring-deco">
            <div>
              <span className="mk-eyebrow">Coaching in Islamabad, Riyadh and online</span>
              <h1>Get clear on your next step, with a coach who <em>understands your world.</em></h1>
              <p className="lead">Whether it’s a hard decision at work, a new role, becoming a parent or just wanting more from life, a Mumkin coach helps you see clearly and move forward. Your first conversation is free.</p>
              <div className="btn-row" style={{ marginBlockStart: 0 }}>
                <Link className="mk-btn" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>
                <Link className="mk-btn secondary" href="/coaches">Browse coaches</Link>
              </div>
              <p className="mk-cap under">6 questions, about 90 seconds. Your first call is free.</p>
              <div className="mk-ticks">
                <span><Icon name="video" /> Online, by phone or in person</span>
                <span><Icon name="clock" /> Sessions in PKT and Saudi time</span>
                <span><Icon name="users" /> {coaches.length} coaches</span>
              </div>
            </div>
            <div className="visual">
              <Suspense fallback={<div className="mk-arch" />}><HeroCoach /></Suspense>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <SectionHead eyebrow="Where would you like to begin?" title="One Mumkin. Three ways in." />
          <div className="mk-paths">
            <Link className="mk-path featured" href="/match">
              <span className="num">01 / For you</span>
              <h3 className="mk-h h3">Find your person.</h3>
              <p>Find a coach who understands what you’re going through.</p>
              <span className="arrow-link">Find my coach <Icon name="arrow" className="mk-flip" /></span>
            </Link>
            <Link className="mk-path" href="/for-business">
              <span className="num">02 / For your organisation</span>
              <h3 className="mk-h h3">Grow together.</h3>
              <p>Executive, leadership and team coaching for the people shaping your business.</p>
              <span className="arrow-link">For organisations <Icon name="arrow" className="mk-flip" /></span>
            </Link>
            <Link className="mk-path" href="/become-a-coach">
              <span className="num">03 / For coaches</span>
              <h3 className="mk-h h3">Join the network.</h3>
              <p>Do your best work as part of a growing network.</p>
              <span className="arrow-link">Become a coach <Icon name="arrow" className="mk-flip" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section sky">
        <div className="wrap">
          <SectionHead eyebrow="Find the right support" title="What do you want to work on?" text="Pick the area closest to your situation. You’ll see the coaches who work on it."
            action={<Link className="arrow-link" href="/coaching">See all coaching areas <Icon name="arrow" className="mk-flip" /></Link>} />
          <div className="area-grid">
            {areas.map((a) => <AreaTile key={a.slug} area={a} count={coachesIn(a.slug).length} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="The people behind Mumkin" title="Meet some of our coaches" text="Real people with real experience in leadership, business, mindset, parenting and wellbeing."
            action={<Link className="mk-btn secondary" href="/coaches">Browse all coaches</Link>} />
          <div className="portrait-row">
            {featured.map((c) => (
              <Link key={c.slug} href={`/coaches/${c.slug}`} className="portrait-card">
                <div className="ph"><img src={c.photo} alt={`${c.name}, ${c.headline.toLowerCase()}`} loading="lazy" /></div>
                <span className="area">{c.headline}</span>
                <h3>{c.name}</h3>
                <p>For {c.who.charAt(0).toLowerCase() + c.who.slice(1)}</p>
                <span className="arrow-link">View profile <Icon name="arrow" className="mk-flip" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section sky" id="watch">
        <div className="wrap">
          <SectionHead eyebrow="Watch and learn" title="See our coaches at work" text="Short talks and full workshops, free on the Mumkin YouTube channel."
            action={<a className="mk-btn secondary" href={site.social.find((s) => s.label === 'YouTube')?.href} target="_blank" rel="noopener noreferrer">More on YouTube<span className="sr-only"> (opens in a new tab)</span></a>} />
          <div className="video-grid">
            {takeTurns(site.videos, (v) => v.coaches[0]).slice(0, 3).map((v) => <Video key={v.id} {...v} by={v.coaches.map((s) => getCoach(s)?.name).filter(Boolean).join(' and ')} />)}
          </div>
          <h3 className="mk-h h3" style={{ marginBlock: '48px 20px' }}>In a minute</h3>
          <Shorts list={shortsFor(() => true)} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="A simple path forward" title="From first question to real progress" />
          <ol className="how">
            <li><h3>Find your coach</h3><p>Answer 6 quick questions and see your 3 best matches, or browse every profile with its available times.</p></li>
            <li><h3>Have a free first conversation</h3><p>Talk through what you want to change and see if it feels right.</p></li>
            <li><h3>Make a plan together</h3><p>You and your coach set clear goals and a session rhythm that suits you.</p></li>
            <li><h3>Keep moving</h3><p>Regular 60-minute sessions help you act, stay focused and stay accountable.</p></li>
          </ol>
          <p className="fine">Most coaching runs for about four months. Paid sessions are booked online and paid by bank transfer.</p>
        </div>
      </section>

      <section className="section band" data-theme="navy">
        <div className="wrap band-grid">
          <div>
            <span className="mk-eyebrow">Coaching for organisations</span>
            <h2 className="mk-h display" style={{ marginBlockStart: 16 }}>Grow the people who grow your business.</h2>
            <p className="lead">Coaching for executives, managers and teams, shaped around your goals after a first conversation with your HR or leadership team.</p>
            <ul className="ticks">
              <li><Icon name="check" /> Executive and Stakeholder Centered Coaching</li>
              <li><Icon name="check" /> Leadership development and team workshops</li>
              <li><Icon name="check" /> Online, or on site in Islamabad and Riyadh</li>
            </ul>
            <div className="btn-row">
              <Link className="mk-btn" href="/for-business#consultation">Request a consultation <Icon name="arrow" className="mk-flip" /></Link>
            </div>
            <p className="mk-cap" style={{ marginBlockStart: 12 }}>A short call to understand your goals. No cost.</p>
          </div>
          <div className="band-media">
            <img src="/images/mumkin/faisal-presenting.webp" alt="Faisal Yasin Khan presenting to a team" loading="lazy" />
            <span className="tag">For the people behind the progress.</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Perspectives on coaching" title="What clients say" />
          <div className="quote-grid">
            <figure className="mk-quote" style={{ margin: 0 }}>
              <blockquote>{q.text}</blockquote>
              <figcaption className="mk-who">
                <span className="av" aria-hidden="true">AS</span>
                <span><b>{q.name}</b><span className="mk-muted">{q.role}, coached by <Link href="/coaches/nayyer-abdul-rab">Nayyer</Link> and <Link href="/coaches/muhammad-umair-akram">Umair</Link></span></span>
              </figcaption>
            </figure>
            <div className="quote-side">
              <h3 className="mk-h h4">Every story is real.</h3>
              <p>We only share words from real Mumkin clients, with their permission. More stories are on the way.</p>
              <Link className="arrow-link" href="/stories">Read client stories <Icon name="arrow" className="mk-flip" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section sky">
        <div className="wrap">
          <SectionHead eyebrow="Ways to keep growing" title="Keep growing between sessions" text="Live online workshops and books from Mumkin coaches."
            action={<span style={{ display: 'flex', gap: 24 }}><Link className="arrow-link" href="/workshops">All workshops <Icon name="arrow" className="mk-flip" /></Link><Link className="arrow-link" href="/books">All books <Icon name="arrow" className="mk-flip" /></Link></span>} />
          <div className="learn-grid">
            {[courses[0], courses[2]].map((c) => (
              <Link key={c.slug} href={`/workshops/${c.slug}`} className="learn-card">
                <div className="media"><img className="mk-art photo" src={c.image} alt="" loading="lazy" /></div>
                <div className="body"><span className="kind">Workshop · 4 Saturdays · Online</span><h3>{c.heading}</h3><p>{c.forWho}</p></div>
              </Link>
            ))}
            <Link href={`/books/${jte.slug}`} className="learn-card">
              <div className="media bookmedia"><Cover b={jte} /></div>
              <div className="body"><span className="kind">Book · by Muhammad Umair Akram</span><h3>True coaching stories of people who faced their fears, and changed.</h3></div>
            </Link>
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
