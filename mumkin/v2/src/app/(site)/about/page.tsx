import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionHead } from '@/components/blocks';
import { getCoach } from '@/content/coaches';

export const metadata: Metadata = {
  title: 'About: Mumkin means possible',
  description: 'Mumkin is a network of coaches helping people and organisations worldwide turn goals into a plan, and the plan into progress.',
};


export default function About() {
  const founders = ['faisal-yasin-khan', 'muhammad-umair-akram', 'nayyer-abdul-rab'].map((s) => getCoach(s)!);
  return (
    <>
      <section className="stage-hero about-hero" data-theme="navy">
        <span className="about-mark" aria-hidden="true" lang="ur">ممکن</span>
        <div className="wrap about-hero-text">
          <h1 className="mk-h display">Mumkin means possible.</h1>
          <p className="lead">It’s the Urdu and Arabic word for what can be done. Since 2017, our coaches have helped leaders, teams and families move from stuck to what’s next.</p>
        </div>
      </section>

      <section className="section story">
        <div className="wrap story-row">
          <div className="story-text">
            <h2 className="mk-h h2">It began in 2017.</h2>
            <p>A few coaches who had led teams themselves started Mumkin with one belief: most people already know more than they think. What they need is a good question, and someone to keep them honest.</p>
            <p>So we chose a name that says it plainly. Mumkin. Possible.</p>
          </div>
          <img className="story-photo" src="/images/mumkin/faisal-presenting.webp" alt="Faisal Yasin Khan speaking to a group" loading="lazy" />
        </div>
      </section>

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

      <section className="section">
        <div className="wrap">
          <SectionHead title="The people behind Mumkin" text="Each of them led people before coaching anyone." />
<div className="h-coaches">
            {founders.map((c) => (
              <Link key={c.slug} href={`/coaches/${c.slug}`} className="h-coach">
                <img src={c.photo} alt="" loading="lazy" />
                <span className="h-coach-cap"><b>{c.name}</b>{c.headline}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
