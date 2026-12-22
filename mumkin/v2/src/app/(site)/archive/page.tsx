// Hidden archive: every hero example, and every section taken off a live page, kept so it can be brought back.
// Not linked anywhere. When a section leaves a page, move its JSX here under a <Gone> label instead of deleting it.
import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Video from '@/components/Video';
import Shorts, { shortsFor } from '@/components/Shorts';
import HeroExamples from '@/components/hero-examples';
import { AreaTile, ClosingBand, CoachCard, Cover, SectionHead } from '@/components/blocks';
import { LogoLane, LovedBelief, LovedClose, LovedCoaches, LovedHero, LovedNumbers, LovedOpen, ThreeWays } from '@/components/Loved';
import TurningPoints from '@/components/TurningPoints';
import Testimonials, { TestimonialRow } from '@/components/Testimonials';
import Heard from '@/components/Heard';
import { areas } from '@/content/areas';
import { coachesIn, getCoach } from '@/content/coaches';
import { books, courses, history, quotes } from '@/content/library';
import { site } from '@/content/site';
import { takeTurns } from '@/lib/turns';

export const metadata: Metadata = { title: 'Archive', robots: { index: false, follow: false } };

function Gone({ from, name }: { from: string; name: string }) {
  return <p className="archive-tag"><b>{from}</b> · {name}</p>;
}

// shortcut: placeholder quotes to judge the layout; replace with real, approved quotes (content/data/quotes.json) before launch.
const sampleQuotes = [
  { text: 'Our leadership team stopped talking past each other. Decisions that used to take weeks now take one meeting.', name: 'Full name', role: 'Head of People, technology company' },
  { text: 'I came in for help with a new role. I left with a way of thinking I use every day.', name: 'Full name', role: 'Director, financial services' },
  { text: 'Sixteen weeks, practical and honest. My team noticed the change before I did.', name: 'Full name', role: 'General Manager, manufacturing' },
  { text: 'Calm, sharp and direct. Exactly what our managers needed.', name: 'Full name', role: 'HR Director, healthcare' },
  { text: 'Our managers now coach their own people instead of fixing everything themselves.', name: 'Full name', role: 'Chief Operating Officer, retail' },
];
const offers = [
  ['briefcase', 'Executive coaching', 'One-to-one coaching for senior leaders, confidential and goal-based.'],
  ['target', 'Stakeholder Centered Coaching', 'The Marshall Goldsmith method for lasting behaviour change, with input from the leader’s colleagues.'],
  ['users', 'Leadership development', 'Coaching and the Leading by Coaching workshop for managers.'],
  ['chat', 'Team coaching and workshops', 'Team Effectiveness, Engage Smart and Lead SMART workshops for teams that need to work better together.'],
  ['heart', 'Emotional intelligence assessment', 'Measure emotional intelligence for a leader or a whole team with the EQ-i 2.0, then build a plan to develop it.'],
  ['path', 'Agile and change management coaching', 'Help teams adapt, and make change stick.'],
];
const beliefs = [
  ['No single plan fits everyone.', 'We build each coaching plan around your situation, strengths and goals.'],
  ['You hold the answers.', 'Our coaching is solution-focused: we ask the questions that help you find your own way forward.'],
  ['Progress needs a plan.', 'We turn goals into clear steps and keep you accountable to them.'],
  ['Results should last.', 'Coaching ends well when you can carry on confidently without us.'],
];
const homeOffers = [
  { img: '/images/mumkin/umair-coaching.webp', title: 'Coach your leaders', text: 'One-to-one executive coaching for senior people facing big decisions.' },
  { img: '/images/mumkin/faisal-presenting.webp', title: 'Coach your teams', text: 'Workshops that help teams trust each other and move faster.' },
  { img: '/images/mumkin/nayyer-flipchart.webp', title: 'Build a coaching culture', text: 'We train your managers to coach their own people.' },
];
const initials = (name: string) => name.split(' ').map((w) => w[0]).slice(0, 2).join('');

export default function Archive() {
  const featured = ['nayyer-abdul-rab', 'faisal-yasin-khan', 'muhammad-umair-akram'].map((s) => getCoach(s)!);
  const q = quotes[0];
  const b = books[0];
  const author = getCoach(b.authorSlug)!;
  const more = books.filter((x) => x.slug !== b.slug && x.authorSlug === b.authorSlug);
  const teasers = b.teasers.map((id) => site.shorts.find((x) => x.id === id) ?? { id, title: '' });

  return (
    <>
      <section className="section tight"><div className="wrap">
        <h1 className="mk-h display">Archive</h1>
        <p className="lead">Hero examples and sections taken off the live pages. Hidden from navigation and search.</p>
      </div></section>

      <Gone from="Hero examples" name="Concepts A to F (E is the live home hero, F was the original second home section)" />
      <HeroExamples />

      <Gone from="Home" name="One Mumkin. Three ways in." />
      <section className="section tight"><div className="wrap">
        <SectionHead title="One Mumkin. Three ways in." />
        <div className="mk-paths">
          <Link className="mk-path featured" href="/match"><span className="num">01 / For you</span><h3 className="mk-h h3">Find your person.</h3><p>Find a coach who understands what you’re going through.</p><span className="arrow-link">Find my coach <Icon name="arrow" className="mk-flip" /></span></Link>
          <Link className="mk-path" href="/for-business"><span className="num">02 / For Leaders</span><h3 className="mk-h h3">Grow together.</h3><p>Executive, leadership and team coaching for the people shaping your business.</p><span className="arrow-link">For Leaders <Icon name="arrow" className="mk-flip" /></span></Link>
          <Link className="mk-path" href="/become-a-coach"><span className="num">03 / For coaches</span><h3 className="mk-h h3">Join the network.</h3><p>Do your best work as part of a growing network.</p><span className="arrow-link">Become a coach <Icon name="arrow" className="mk-flip" /></span></Link>
        </div>
      </div></section>

      <Gone from="Home" name="What do you want to work on? (coaching areas)" />
      <section className="section sky"><div className="wrap">
        <SectionHead title="What do you want to work on?" text="Pick the area closest to your situation. You’ll see the coaches who work on it."
          action={<Link className="arrow-link" href="/coaching">See all coaching areas <Icon name="arrow" className="mk-flip" /></Link>} />
        <div className="area-grid">{areas.map((a) => <AreaTile key={a.slug} area={a} count={coachesIn(a.slug).length} />)}</div>
      </div></section>

      <Gone from="Home" name="Meet some of our coaches (cards with profile links)" />
      <section className="section"><div className="wrap">
        <SectionHead title="Meet some of our coaches" text="Real people with real experience in leadership, business, mindset, parenting and wellbeing."
          action={<Link className="mk-btn secondary" href="/coaches">Browse all coaches</Link>} />
        <div className="portrait-row three">
          {featured.map((c) => (
            <Link key={c.slug} href={`/coaches/${c.slug}`} className="portrait-card">
              <div className="ph"><img src={c.photo} alt="" loading="lazy" /></div>
              <span className="area">{c.headline}</span><h3>{c.name}</h3>
              <p>For {c.who.charAt(0).toLowerCase() + c.who.slice(1)}</p>
              <span className="arrow-link">View profile <Icon name="arrow" className="mk-flip" /></span>
            </Link>
          ))}
        </div>
      </div></section>

      <Gone from="Home" name="See our coaches at work (mixed talks and shorts)" />
      <section className="section sky"><div className="wrap">
        <SectionHead title="See our coaches at work" text="Short talks and full workshops on the Mumkin YouTube channel." />
        <div className="video-grid">
          {takeTurns(site.videos, (v) => v.coaches[0]).slice(0, 3).map((v) => <Video key={v.id} {...v} by={v.coaches.map((s) => getCoach(s)?.name).filter(Boolean).join(' and ')} />)}
        </div>
        <h3 className="mk-h h3" style={{ marginBlock: '48px 20px' }}>In a minute</h3>
        <Shorts list={shortsFor(() => true)} />
      </div></section>

      <Gone from="Home" name="From first question to real progress (individual steps)" />
      <section className="section"><div className="wrap">
        <SectionHead title="From first question to real progress" />
        <ol className="how">
          <li><h3>Find your coach</h3><p>Answer 6 quick questions and see your 3 best matches, or browse every profile with its available times.</p></li>
          <li><h3>Have a first conversation</h3><p>Talk through what you want to change and see if it feels right.</p></li>
          <li><h3>Make a plan together</h3><p>You and your coach set clear goals and a session rhythm that suits you.</p></li>
          <li><h3>Keep moving</h3><p>Regular 60-minute sessions help you act, stay focused and stay accountable.</p></li>
        </ol>
        <p className="fine">Most coaching runs for about four months. Paid sessions are booked online and paid by bank transfer.</p>
      </div></section>

      <Gone from="Home" name="Navy band photo (Faisal presenting)" />
      <section className="section band" data-theme="navy"><div className="wrap band-grid">
        <div><h2 className="mk-h display">Grow the people who grow your business.</h2></div>
        <div className="band-media"><img src="/images/mumkin/faisal-presenting.webp" alt="" loading="lazy" /><span className="tag">For the people behind the progress.</span></div>
      </div></section>

      <Gone from="Home" name="What clients say (the single published quote)" />
      <section className="section"><div className="wrap">
        <SectionHead title="In their words" />
        <div className="quote-grid">
          <figure className="mk-quote" style={{ margin: 0 }}><blockquote>{q.text}</blockquote>
            <figcaption className="mk-who"><span className="av" aria-hidden="true">AS</span><span><b>{q.name}</b><span className="mk-muted">{q.role}</span></span></figcaption>
          </figure>
          <div className="quote-side"><h3 className="mk-h h4">Every story is real.</h3><p>We only share words from real people Mumkin coached, with their permission.</p></div>
        </div>
      </div></section>

      <Gone from="Home" name="Keep growing between sessions (workshops with photos, plus a book)" />
      <section className="section sky"><div className="wrap">
        <SectionHead title="Keep growing between sessions" text="Live online workshops and books from Mumkin coaches." />
        <div className="learn-grid">
          {[courses[0], courses[2]].map((c) => (
            <Link key={c.slug} href={`/workshops/${c.slug}`} className="learn-card"><div className="media"><img className="mk-art photo" src={c.image} alt="" loading="lazy" /></div><div className="body"><span className="kind">Workshop · 4 Saturdays · Online</span><h3>{c.heading}</h3><p>{c.forWho}</p></div></Link>
          ))}
          <Link href={`/books/${b.slug}`} className="learn-card"><div className="media bookmedia"><Cover b={b} /></div><div className="body"><span className="kind">Book · by {b.author}</span><h3>True coaching stories of people who faced their fears, and changed.</h3></div></Link>
        </div>
      </div></section>

      <Gone from="Home" name="Ideas for leaders (Corporate Majlis talks)" />
      <section className="section sky" id="watch">
        <div className="wrap">
          <SectionHead title="Ideas for leaders" text="Talks from our Corporate Majlis series on trust, culture and credibility at work."
            action={<a className="mk-btn secondary" href={site.social.find((s) => s.label === 'YouTube')?.href} target="_blank" rel="noopener noreferrer">More on YouTube<span className="sr-only"> (opens in a new tab)</span></a>} />
          <div className="video-grid">
            {history.filter((h) => h.kind === 'Corporate Majlis' && h.video).slice(0, 3).map((h) => <Video key={h.video} id={h.video} title={h.title} />)}
          </div>
        </div>
      </section>

      <Gone from="Home" name="Blue band: Grow the people who grow your business" />
      <section className="section band" data-theme="navy">
        <div className="wrap">
          <div style={{ maxInlineSize: 760 }}>
            <h2 className="mk-h display">Grow the people who grow your business.</h2>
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
        </div>
      </section>

      <Gone from="Home" name="Testimonials: one large quote and four short ones (sample text)" />
      <section className="section h-testi" aria-labelledby="testi-h">
        <div className="wrap">
          <h2 id="testi-h" className="sr-only">In their words</h2>
          <figure className="h-tq">
            <blockquote className="mk-h">{sampleQuotes[0].text}</blockquote>
            <figcaption><span className="av" aria-hidden="true">{initials(sampleQuotes[0].name)}</span><span><b>{sampleQuotes[0].name}</b>{sampleQuotes[0].role}</span></figcaption>
          </figure>
          <div className="h-tq-grid">
            {sampleQuotes.slice(1).map((q) => (
              <figure key={q.text}>
                <blockquote>{q.text}</blockquote>
                <figcaption><b>{q.name}</b>{q.role}</figcaption>
              </figure>
            ))}
          </div>
          <p className="h-tq-foot">
            <Link className="arrow-link" href="/stories">Read more stories <Icon name="arrow" className="mk-flip" /></Link>
          </p>
          <p className="mk-cap h-tq-note">Sample testimonials for layout only. Replace with real, approved quotes before launch.</p>
        </div>
      </section>

      <Gone from="Home" name="Workshops for your people" />
      <section className="section sky">
        <div className="wrap">
          <SectionHead title="Workshops for your people" text="Live online programmes your managers and staff can join."
            action={<Link className="arrow-link" href="/workshops">All workshops <Icon name="arrow" className="mk-flip" /></Link>} />
          <div className="learn-grid">
            {courses.filter((c) => c.slug !== 'intelligent-parenting').map((c) => (
              <Link key={c.slug} href={`/workshops/${c.slug}`} className="learn-card">
                <div className="body"><span className="kind">Workshop · 4 Saturdays · Online</span><h3>{c.heading}</h3><p>{c.forWho}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Gone from="Books" name="Book grid with “Buy at” links and the shop note" />
      <section className="section"><div className="wrap">
        <div className="book-grid">
          {books.map((x) => (
            <Link key={x.slug} href={`/books/${x.slug}`} className="mk-bookcard"><Cover b={x} /><div><span className="lang">{x.language}</span><h4>{x.title}</h4><span className="by">by {x.author}</span></div><span className="arrow-link">Buy at {x.shop} <Icon name="arrow" className="mk-flip" /></span></Link>
          ))}
        </div>
        <p className="note"><Icon name="info" />Books are sold by their publisher. Each button takes you to the publisher’s shop, which sets the price and delivery.</p>
      </div></section>

      <Gone from="Book page" name="Buy box (price, editions, buy and intro-call buttons)" />
      <section className="section"><div className="wrap" style={{ maxInlineSize: 560 }}>
        <div className="buybox">
          <div className="price"><b>{b.price || `On ${b.shop}`}</b><span>{b.price ? `Price at ${b.shop}` : 'Price and delivery set by Amazon'}</span></div>
          <div className="editions" aria-label="Editions">{b.editions.map((e) => <span key={e}>{e}</span>)}</div>
          <a className="mk-btn" href={b.buyUrl} target="_blank" rel="noopener noreferrer">Buy at {b.shop} <Icon name="external" /></a>
          <Link className="mk-btn secondary" href={`/coaches/${author.slug}#book`}>Intro call with {author.name.split(' ')[0]}</Link>
          <ul>
            <li><Icon name="shield" />Sold and delivered by {b.shop}</li>
            <li><Icon name="book" />Written by a Mumkin coach, from real coaching conversations</li>
          </ul>
        </div>
      </div></section>

      <Gone from="Book page" name="Author band with credentials and booking buttons" />
      <section className="section author-band"><div className="wrap author-grid">
        <span className="author-photo"><img src={author.photo} alt="" /></span>
        <div>
          <h2 className="mk-h display" style={{ marginBlock: '12px 4px' }}>{author.name}</h2>
          <p className="author-role">{author.headline}{author.city ? ` · ${author.city}` : ''}</p>
          {author.training.length > 0 && <ul className="author-creds">{author.training.slice(0, 4).map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>}
          <div className="btn-row">
            <Link className="mk-btn" href={`/coaches/${author.slug}#book`}>Book an intro call with {author.name.split(' ')[0]} <Icon name="arrow" className="mk-flip" /></Link>
            <Link className="mk-btn secondary" href={`/coaches/${author.slug}`}>View full profile</Link>
          </div>
        </div>
      </div></section>

      <Gone from="Book page" name="Inside the book, themes and details table" />
      <section className="section sky"><div className="wrap split">
        <div>
          <h2 className="mk-h h2">Inside the book</h2>
          {b.themes.length > 0 && <ul className="tick-list" style={{ marginBlockStart: 16 }}>{b.themes.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>}
        </div>
        <div className="card"><h3>Details</h3>
          <table className="specs"><tbody>
            <tr><th scope="row">Author</th><td>{b.author}</td></tr>
            <tr><th scope="row">Language</th><td>{b.language}</td></tr>
            {b.pages && <tr><th scope="row">Pages</th><td>{b.pages}</td></tr>}
            <tr><th scope="row">Editions</th><td>{b.editions.join(', ')}</td></tr>
            <tr><th scope="row">Sold by</th><td>{b.shop}</td></tr>
          </tbody></table>
        </div>
      </div></section>

      {teasers.length > 0 && <>
        <Gone from="Book page" name="Video teasers" />
        <section className="section"><div className="wrap"><div style={{ maxInlineSize: 520 }}><Shorts list={teasers.map((t) => ({ ...t, areas: [], coaches: [] }))} /></div></div></section>
      </>}

      {more.length > 0 && <>
        <Gone from="Book page" name="More by the author" />
        <section className="section sky"><div className="wrap">
          <div className="book-grid">{more.map((x) => <Link key={x.slug} href={`/books/${x.slug}`} className="mk-bookcard"><Cover b={x} /><div><span className="lang">{x.language}</span><h4>{x.title}</h4></div></Link>)}</div>
        </div></section>
      </>}

      {/* Moved off in the Dec 2026 simplification. */}
      <Gone from="For Leaders" name="Programmes shaped around your goals (six boxes)" />
      <section className="section band" data-theme="navy">
        <div className="wrap">
          <SectionHead title="Programmes shaped around your goals" />
          <div className="card-grid">
            {offers.map(([ic, t, d]) => <div key={t} className="card"><span className="ic"><Icon name={ic} /></span><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>
      <Gone from="Home" name="Closing band: Let’s talk about your team" />
      <ClosingBand title="Let’s talk about your team." text="One conversation with your HR or leadership team is where it starts." cta={['Talk to us', '/for-business#consultation']} />
      <Gone from="For Leaders" name="From first call to measurable change (4 steps)" />
      <section className="section">
        <div className="wrap">
          <SectionHead title="From first call to measurable change" />
          <ol className="how">
            <li><h3>Consultation</h3><p>We meet your HR or leadership team to understand your goals and people.</p></li>
            <li><h3>Proposal</h3><p>We suggest coaches, format and length, with clear measures of success.</p></li>
            <li><h3>Coaching</h3><p>Sessions online, or on site in Islamabad or Riyadh.</p></li>
            <li><h3>Review</h3><p>We report progress against the goals we agreed, while individual sessions stay confidential.</p></li>
          </ol>
        </div>
      </section>
      <Gone from="About" name="A clear process from first call to results (5 steps)" />
      <section className="section sky">
        <div className="wrap">
          <SectionHead title="A clear process from first call to results" />
          <ol className="how five">
            <li><h3>First conversation</h3><p>We listen to what’s going on and what you’d like to change.</p></li>
            <li><h3>Matching</h3><p>We suggest the coach whose experience fits your situation.</p></li>
            <li><h3>Your progress plan</h3><p>You and your coach agree goals, how you’ll measure them and how often you’ll meet.</p></li>
            <li><h3>Coaching cycle</h3><p>Usually 16 weeks of 60-minute sessions: every fortnight, weekly or twice a week.</p></li>
            <li><h3>Review and next steps</h3><p>You review progress together, and can extend for three more months.</p></li>
          </ol>
        </div>
      </section>
      <Gone from="About" name="Recognised methods, used for you" />
      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="mk-h h2" style={{ marginBlockStart: 12 }}>Recognised methods, used for you</h2>
            <p className="lead-sm">Our coaches are trained in recognised methods and use what suits you.</p>
          </div>
          <ul className="tick-list" style={{ fontSize: 17 }}>
            {['Solution-focused coaching (Erickson)', 'Gender-intelligent coaching (Mars Venus)', 'Marshall Goldsmith Stakeholder Centered Coaching for leaders', 'Emotional intelligence assessment', 'NLP', 'Agile and change management coaching'].map((x) => <li key={x}><Icon name="check" />{x}</li>)}
          </ul>
        </div>
      </section>
      <Gone from="About" name="People at every stage" />
      <section className="section sky">
        <div className="wrap">
          <SectionHead title="People at every stage" />
          <ul className="inline-list">
            {['Business owners and entrepreneurs', 'Executives and managers', 'Teams and HR leaders', 'Working women and mothers', 'Parents', 'Graduates and students', 'Teachers and professionals in any field'].map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </section>
      <Gone from="About" name="Closing band: Let’s talk about what’s possible for you" />
      <ClosingBand title="Let’s talk about what’s possible for you." />
      <Gone from="Workshops" name="Note: Training a whole team?" />
          <p className="note"><Icon name="info" />Training a whole team? We run these workshops for organisations too. <Link href="/for-business#consultation">Request a consultation</Link></p>
      <Gone from="Workshops" name="Closing band: Prefer one-to-one support?" />
      <ClosingBand title="Prefer one-to-one support?" text="A coach can help you put what you learn into practice." />
      <Gone from="Coach profile" name="Book an intro call button and price" />
              <div className="btn-row" style={{ marginBlockStart: 24 }}>
                <a className="mk-btn" href="#book">Book an intro call <Icon name="arrow" className="mk-flip" /></a>
                <span className="mk-from">Sessions from<b>PKR 00,000</b></span>
              </div>
      <Gone from="Coach profile" name="More coaches like this coach" />
      <section className="section sky">
        <div className="wrap">
          <h2 className="mk-h h2" style={{ marginBlockEnd: 32 }}>More coaches like Nayyer</h2>
          <div className="coach-grid">{featured.map((x) => <CoachCard key={x.slug} coach={x} />)}</div>
        </div>
      </section>
      {/* From branch mumkin-akaneya-style, not adopted. */}

      <Gone from="About" name="Story: A session is quiet (Akaneya style)" />
      <section className="section story">
        <div className="wrap story-row flip">
          <div className="story-text">
            <h2 className="mk-h h2">A session is quiet.</h2>
            <p>One hour, one conversation. Your coach listens more than they speak, asks the question you have been putting off, and leaves you with one thing to do before you meet again.</p>
            <p>What you say stays between you and your coach.</p>
          </div>
          <img className="story-photo" src="/images/mumkin/umair-coaching.webp" alt="Muhammad Umair Akram in a coaching conversation" loading="lazy" />
        </div>
      </section>
      <Gone from="About" name="Four ideas behind every session" />
      <section className="section">
        <div className="wrap">
          <SectionHead title="Four ideas behind every session" />
          <div className="card-grid four">
            {beliefs.map(([t, d], i) => <div key={t} className="card"><span className="big-num">0{i + 1}</span><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>
      <Gone from="Home" name="Three ways to work with us, no heading (second section under the hero)" />
      <ThreeWays title={false} />
      <Gone from="Home" name="Bring Mumkin in. Three ways we work with you." />
      <section className="section">
        <div className="wrap">
          <h2 className="mk-h h2 h-title">Bring Mumkin in. Three ways we work with you.</h2>
          <div className="h-offers">
            {homeOffers.map((o) => (
              <Link key={o.title} href="/for-business" className="h-offer">
                <img src={o.img} alt="" loading="lazy" />
                <h3 className="mk-h h3">{o.title}</h3>
                <p>{o.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Gone from="Home" name="The coaches who lead our work (portraits)" />
      <section className="section">
        <div className="wrap">
          <SectionHead title="The coaches who lead our work" text="They coach executives, managers and teams, one to one and in the room." />
          <div className="h-coaches">
            {featured.map((c) => (
              <Link key={c.slug} href={`/coaches/${c.slug}`} className="h-coach">
                <img src={c.photo} alt="" loading="lazy" />
                <span className="h-coach-cap"><b>{c.name}</b>{c.headline}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Gone from="For Organisations" name="You’ve heard this before (tap to see the change)" />
      <section className="section">
        <div className="wrap">
          <SectionHead title="You’ve heard this before." text="What leaders tell us in the first conversation. Tap one to see what coaching changes." />
          <Heard />
        </div>
      </section>
      <Gone from="For Organisations" name="Coaches who have led teams themselves (portraits)" />
      <section className="section sky">
        <div className="wrap">
          <SectionHead title="Coaches who have led teams themselves" />
          <div className="h-coaches">
            {['nayyer-abdul-rab', 'faisal-yasin-khan', 'muhammad-umair-akram'].map((s) => getCoach(s)!).map((c) => (
              <Link key={c.slug} href={`/coaches/${c.slug}`} className="h-coach">
                <img src={c.photo} alt="" loading="lazy" />
                <span className="h-coach-cap"><b>{c.name}</b>{c.headline}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Gone from="Books" name="Navy spotlight hero with three fanned books" />
      <section className="stage-hero" data-theme="navy">
        <div className="wrap stage-grid">
          <div>
            <h1 className="mk-h display">{b.title}</h1>
            <p className="lead">{b.summary}</p>
            <Link className="arrow-link" href={`/books/${b.slug}`}>Read more <Icon name="arrow" className="mk-flip" /></Link>
            {b.credits.length > 0 && <ul className="bk-facts">{b.credits.map((c) => <li key={c}>{c}</li>)}</ul>}
          </div>
          <div className="bk-hero-cover bk-fan" aria-hidden="true">{[books[1], books[2], b].map((b) => <Link key={b.slug} href={`/books/${b.slug}`} tabIndex={-1}><Cover b={b} /></Link>)}</div>
        </div>
      </section>
      <Gone from="Book page" name="About the author (coach photo, bio, other books)" />
      {(() => {
        const author = featured[2], more = books.filter((x) => x.authorSlug === author.slug);
        return (
          <section className="section sky">
            <div className="wrap author-grid">
              <Link href={`/coaches/${author.slug}`} className="author-photo" tabIndex={-1} aria-hidden="true"><img src={author.photo} alt="" /></Link>
              <div>
                <h2 className="mk-h h2">{author.name}</h2>
                <p className="lead">{author.bio.split('. ').slice(0, 2).join('. ').replace(/\.?$/, '.')}</p>
                {more.length > 0 && <p className="mk-muted">Also by {author.name.split(' ')[0]}: {more.map((x, i) => <span key={x.slug}>{i ? ', ' : ''}<Link href={`/books/${x.slug}`}>{x.title}</Link></span>)}</p>}
                <Link className="arrow-link" href={`/coaches/${author.slug}`}>About {author.name.split(' ')[0]} <Icon name="arrow" className="mk-flip" /></Link>
              </div>
            </div>
          </section>
        );
      })()}
      <Gone from="research/Loved" name="Hero: Great leaders are coached." />
      <LovedHero />
      <Gone from="research/Loved" name="Moving logo lane" />
      <LogoLane />
      <Gone from="research/Loved" name="Leaders call us at a turning point." />
      <TurningPoints title="Leaders call us at a turning point." />
      <Gone from="research/Loved" name="Three ways to work with us." />
      <ThreeWays />
      <Gone from="research/Loved" name="Belief statement" />
      <LovedBelief />
      <Gone from="research/Loved" name="Meet three of our coaches" />
      <LovedCoaches />
      <Gone from="research/Loved" name="Mumkin in numbers" />
      <LovedNumbers />
      <Gone from="research/Loved" name="We also teach in the open." />
      <LovedOpen />
      <Gone from="research/Loved" name="Closing: Talk to a coach." />
      <LovedClose />
      <Gone from="Home" name="In their words. (testimonials as a scrolling row of cards)" />
      <TestimonialRow />
      <Gone from="Home" name="In their words. (centred carousel, two cards each side, not edge to edge)" />
      <Testimonials edge={false} />
    </>
  );
}
