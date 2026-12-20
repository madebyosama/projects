import Link from 'next/link';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { coaches } from '@/content/coaches';
import Icon from '@/components/Icon';
import FlipIn from '@/components/FlipIn';

// F: the original second home section ("Get clear on your next step"), saved for review. Styles live in globals.css (.home-hero).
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
        <div className="mk-next" style={{ marginTop: 6 }}><Icon name="calendar" /> Next available call: {hero.nextFree}</div>
      </FlipIn>
    </>
  );
}

export default function ConceptF() {
  return (
    <section className="home-hero">
      <div className="wrap">
        <div className="mk-hero mk-ring-deco">
          <div>
            <span className="mk-eyebrow">Coaching in Islamabad, Riyadh and online</span>
            <h1>Get clear on your next step, with a coach who <em>understands your world.</em></h1>
            <p className="lead">Whether it’s a hard decision at work, a new role, becoming a parent or just wanting more from life, a Mumkin coach helps you see clearly and move forward.</p>
            <div className="btn-row" style={{ marginBlockStart: 0 }}>
              <Link className="mk-btn" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>
              <Link className="mk-btn secondary" href="/coaches">Browse coaches</Link>
            </div>
            <p className="mk-cap under">6 questions, about 90 seconds.</p>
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
  );
}
