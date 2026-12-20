import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionHead } from '@/components/blocks';
import { getCoach } from '@/content/coaches';

export const metadata: Metadata = {
  title: 'About: Mumkin means possible',
  description: 'Mumkin is a network of coaches helping people and organisations worldwide turn goals into a plan, and the plan into progress.',
};

const beliefs = [
  ['No single plan fits everyone.', 'We build each coaching plan around your situation, strengths and goals.'],
  ['You hold the answers.', 'Our coaching is solution-focused: we ask the questions that help you find your own way forward.'],
  ['Progress needs a plan.', 'We turn goals into clear steps and keep you accountable to them.'],
  ['Results should last.', 'Coaching ends well when you can carry on confidently without us.'],
];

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

      <section className="section">
        <div className="wrap">
          <SectionHead title="Four ideas behind every session" />
          <div className="card-grid four">
            {beliefs.map(([t, d], i) => <div key={t} className="card"><span className="big-num">0{i + 1}</span><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>




      <section className="section">
        <div className="wrap">
          <SectionHead title="The people behind Mumkin" />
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
