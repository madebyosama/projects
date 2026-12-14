import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { ClosingBand, SectionHead } from '@/components/blocks';
import { coaches, getCoach } from '@/content/coaches';

export const metadata: Metadata = {
  title: 'About Mumkin | Certified Coaches, Practical Results',
  description: 'Mumkin is a network of coaches helping people and organisations in Pakistan, Saudi Arabia and beyond turn goals into a plan, and the plan into progress.',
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
      <section className="page-hero sky">
        <div className="wrap split" style={{ alignItems: 'center' }}>
          <div>
            <span className="mk-eyebrow">About Mumkin</span>
            <h1 className="mk-h display">We believe what’s next is possible.</h1>
            <p className="lead">“Mumkin” means “possible” in Urdu and Arabic. We’re a team of business and life coaches who help people and organisations get unstuck, find clarity and make steady progress on what matters to them.</p>
          </div>
          <div className="band-media"><img src="/images/mumkin/umair-coaching.webp" alt="Muhammad Umair Akram in a coaching conversation with a client" style={{ borderRadius: 'var(--radius-lg)' }} /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="What we believe" title="Four ideas behind every session" />
          <div className="card-grid four">
            {beliefs.map(([t, d], i) => <div key={t} className="card"><span className="ic"><b style={{ font: '700 16px var(--font-heading)' }}>{i + 1}</b></span><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section sky">
        <div className="wrap">
          <SectionHead eyebrow="How we coach" title="A clear process from first call to results" />
          <ol className="how five">
            <li><h3>Free first conversation</h3><p>We listen to what’s going on and what you’d like to change.</p></li>
            <li><h3>Matching</h3><p>We suggest the coach whose experience fits your situation.</p></li>
            <li><h3>Your progress plan</h3><p>You and your coach agree goals, how you’ll measure them and how often you’ll meet.</p></li>
            <li><h3>Coaching cycle</h3><p>Usually 16 weeks of 60-minute sessions: every fortnight, weekly or twice a week.</p></li>
            <li><h3>Review and next steps</h3><p>You review progress together, and can extend for three more months.</p></li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <span className="mk-eyebrow">Our approaches</span>
            <h2 className="mk-h h2" style={{ marginBlockStart: 12 }}>Recognised methods, used for you</h2>
            <p className="lead-sm">Our coaches are trained in recognised methods and use what suits you.</p>
          </div>
          <ul className="tick-list" style={{ fontSize: 17 }}>
            {['Solution-focused coaching (Erickson)', 'Gender-intelligent coaching (Mars Venus)', 'Marshall Goldsmith Stakeholder Centered Coaching for leaders', 'Emotional intelligence assessment', 'NLP', 'Agile and change management coaching'].map((x) => <li key={x}><Icon name="check" />{x}</li>)}
          </ul>
        </div>
      </section>

      <section className="section sky">
        <div className="wrap">
          <SectionHead eyebrow="Who we work with" title="People at every stage" />
          <ul className="chips" style={{ gap: 10 }}>
            {['Business owners and entrepreneurs', 'Executives and managers', 'Teams and HR leaders', 'Working women and mothers', 'Parents', 'Graduates and students', 'Teachers and professionals in any field'].map((x) => (
              <li key={x} style={{ background: '#fff', fontSize: 15, padding: '10px 16px' }}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Our team" title="The people behind Mumkin" action={<Link className="mk-btn secondary" href="/coaches">Meet all {coaches.length} coaches</Link>} />
          <div className="portrait-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {founders.map((c) => (
              <Link key={c.slug} href={`/coaches/${c.slug}`} className="portrait-card">
                <div className="ph"><img src={c.photo} alt={`${c.name}, ${c.headline.toLowerCase()}`} loading="lazy" /></div>
                <span className="area">{c.headline}</span>
                <h3>{c.name}</h3>
                <p>{c.city ? `Based in ${c.city}` : ''}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand title="Let’s talk about what’s possible for you." />
    </>
  );
}
