import Link from 'next/link';
import Icon from '@/components/Icon';
import CountUp from '@/components/CountUp';
import { books, history } from '@/content/library';
import { coaches, getCoach } from '@/content/coaches';

// Sections first designed in research/Loved (v8). Photos: Unsplash (Unsplash licence), self-hosted in /images/org.

export function ThreeWays({ title = true }: { title?: boolean }) {
  const ways = [
    ['One leader. One coach.', 'Executive coaching', 'Private work on how you lead, decide and speak, built around the real problems on your desk this week.', 'way-executive'],
    ['Leaders who grow leaders.', 'Leadership development', 'Your managers learn to coach their own people, so better leadership does not stop at the top floor.', 'way-leadership'],
    ['One team. One direction.', 'Team coaching', 'The leadership team works together on how it talks, decides and holds itself to account.', 'way-team'],
  ];
  return (
    <section className="section ways" aria-labelledby={title ? 'ways-h' : undefined} aria-label={title ? undefined : 'Three ways to work with us'}>
      <div className="wrap">
        {title && <h2 id="ways-h" className="mk-h h2">Three ways to work with us.</h2>}
        {ways.map(([h, name, p, img], i) => (
          <article key={h} className={`way${i === 1 ? ' dark' : ''}`} data-theme={i === 1 ? 'navy' : undefined}>
            <div className="way-text"><h3 className="mk-h display">{h}</h3><p><b>{name}.</b> {p}</p></div>
            <figure><img src={`/images/org/${img}.webp`} alt="" loading="lazy" /></figure>
          </article>
        ))}
      </div>
    </section>
  );
}

// Counted from the content, so the figures stay true as the data grows.
// Only figures we can prove from the site's own data, so they stay true as it grows.
// shortcut: mumkin.co also claims 7,500+ coaching hours, 750+ people coached and 150+ business workshops; use those once Mumkin confirms the source.
export function Numbers() {
  const first = Math.min(...history.map((h) => +h.date.slice(0, 4)));
  return (
    <section className="section" aria-label="Mumkin in numbers">
      <div className="wrap nums">
        <div><CountUp to={2017} from={2000} /><span>Coaching leaders since</span></div>
        <div><CountUp to={history.length} plus /><span>Workshops and Majlis sessions since {first}</span></div>
        <div><CountUp to={history.filter((h) => h.video).length} plus /><span>Sessions recorded and online</span></div>
        {/* 6 = the published books plus the one shown as "Coming soon" on the Books page; drop the + 1 once it is in books.json. */}
        <div><CountUp to={books.length + 1} /><span>Books written by our coaches</span></div>
      </div>
    </section>
  );
}

// The first version (kept for the archive copy of research/Loved).
export function LovedNumbers() {
  return (
    <section className="section" aria-label="Mumkin in numbers">
      <div className="wrap nums">
        <div><CountUp to={2017} from={2000} /><span>Coaching leaders since</span></div>
        <div><CountUp to={history.length} /><span>Workshops and Majlis sessions</span></div>
        <div><CountUp to={books.length} /><span>Books written by our coaches</span></div>
        <div><CountUp to={coaches.length} /><span>Coaches, online and in person</span></div>
      </div>
    </section>
  );
}

// Elm and COMSATS, supplied by Mumkin (public/images/logos).
const LOGOS = [['/images/logos/elm.svg', 'Elm'], ['/images/logos/comsats.png', 'COMSATS']];
// White versions for dark backgrounds (comsats-white.png: the seal with its lettering cut out).
const WHITE = [['/images/logos/elm.svg', 'Elm'], ['/images/logos/comsats-white.png', 'COMSATS']];
export function LogoLane({ white = false }: { white?: boolean }) {
  const row = Array.from({ length: 4 }, () => (white ? WHITE : LOGOS)).flat(); // enough to fill a wide screen; the copy makes the loop seamless
  return (
    <section className={`logo-lane${white ? ' white' : ''}`} aria-label="Organisations we have worked with">
      <div className="logo-lane-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined}>
            {row.map(([src, name], i) => <li key={i}><img src={src} alt={copy ? '' : name} /></li>)}
          </ul>
        ))}
      </div>
    </section>
  );
}

// The rest of the Loved page, kept for /archive.
export function LovedHero() {
  return (
    <section className="loved-hero" data-theme="navy">
      <img src="/images/hero-trailer.webp" alt="" />
      <div className="wrap">
        <h1 className="mk-h display">Great leaders are <em>coached.</em></h1>
        <div><p className="lead">Executive and team coaching for senior leaders and their teams, in Islamabad and Riyadh.</p>
          <Link className="mk-btn" href="/talk">Talk to a coach <Icon name="arrow" className="mk-flip" /></Link></div>
      </div>
    </section>
  );
}

export function LovedBelief() {
  return (
    <section className="section loved-belief">
      <div className="wrap">
        <h2 className="mk-h display">We will not hand you answers. We will help you find better ones, and stand behind them.</h2>
        <p className="lead">Good coaching asks the questions nobody around you will ask. The decisions stay yours.</p>
      </div>
    </section>
  );
}

export function LovedCoaches() {
  const three = ['nayyer-abdul-rab', 'faisal-yasin-khan', 'muhammad-umair-akram'].map((s) => getCoach(s)!);
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="mk-h h2">Meet three of our {coaches.length} coaches.</h2>
        <div className="h-coaches">
          {three.map((c) => (
            <Link key={c.slug} href={`/coaches/${c.slug}`} className="h-coach"><img src={c.photo} alt="" loading="lazy" /><span className="h-coach-cap"><b>{c.name}</b>{c.headline}</span></Link>
          ))}
        </div>
        <p className="mk-muted">Our coaches are certified in Marshall Goldsmith, Erickson, EQ-i 2.0 and Mars Venus coaching.</p>
      </div>
    </section>
  );
}

export function LovedOpen() {
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="mk-h h2">We also teach in the open.</h2>
        <p className="lead">Our coaches run workshops and Majlis for leaders and the people who work with them.</p>
        <div className="loved-mos">
          {['open-audience', 'open-speaker', 'open-listening'].map((img) => <figure key={img}><img src={`/images/org/${img}.webp`} alt="" loading="lazy" /></figure>)}
        </div>
      </div>
    </section>
  );
}

export function LovedClose() {
  return (
    <section className="section loved-close" data-theme="navy">
      <div className="wrap loved-close-grid">
        <div><h2 className="mk-h display">Talk to a coach.</h2><p className="lead">Tell us what you want to change.</p></div>
        <ul>
          <li><a href="mailto:info@mumkin.co"><span><small>Email</small><b>info@mumkin.co</b></span><Icon name="arrow" className="mk-flip" /></a></li>
          <li><a href="https://wa.me/923335153102" target="_blank" rel="noopener noreferrer"><span><small>WhatsApp</small><b>+92 333 5153102</b></span><Icon name="arrow" className="mk-flip" /></a></li>
        </ul>
      </div>
    </section>
  );
}
