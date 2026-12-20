import { cms } from '@/lib/cms';
import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import DemoForm from '@/components/DemoForm';
import { CoachCard, SectionHead } from '@/components/blocks';

export const metadata: Metadata = {
  title: 'Executive, Leadership & Team Coaching for Organisations',
  description: 'Coaching and workshops for leaders and teams in Pakistan and Saudi Arabia. Tell us your goals and we’ll design a programme around them.',
};

export default async function ForBusiness() {
  const { getCoach, services } = await cms();
  return (
    <>
      <section className="org-band">
        <div className="wrap org-grid">
          <div className="fh-stack tight">
            <p className="mk-eyebrow">Coaching for organisations</p>
            <h1 className="mk-h display">Grow the people who grow your business.</h1>
            <p className="lead">Your strategy is only as strong as the leaders and teams carrying it out. Mumkin coaches work with executives, managers and teams to lead change, communicate better and deliver.</p>
            <div className="fh-actions"><a className="mk-btn lg" href="#consultation">Request a consultation <Icon name="arrow" className="mk-flip" /></a></div>
            <p className="mk-cap">A short call to understand your goals. No cost.</p>
          </div>
          <img src="/images/scenes/team-table.webp" alt="A leadership team working together around a table" />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <span className="mk-eyebrow">Sound familiar?</span>
            <h2 className="mk-h h2" style={{ marginBlockStart: 12 }}>Problems we help with</h2>
            <p className="lead-sm">If one of these is slowing your organisation down, a first conversation is a good place to start.</p>
          </div>
          <ul className="sound-list">
            {['New leaders who need to lead people, not just tasks', 'Senior leaders facing big change or decisions', 'Teams that don’t trust each other or work in silos', 'Managers who need to develop their people, not just direct them', 'Change programmes that stall because people don’t come along']
              .map((p) => <li key={p}><Icon name="check" />{p}</li>)}
          </ul>
        </div>
      </section>

      <section className="section sky">
        <div className="wrap">
          <SectionHead title="Programmes, workshops and assessments" text="Each one is shaped around your goals after a first conversation with your HR or leadership team." />
          <div className="card-grid">
            {services.filter((s) => s.kind === 'organisations').map((s) => (
              <Link key={s.slug} className="card link-card" href={`/services/${s.slug}`}>
                <span className="kind">{s.label}</span><h3>{s.title}</h3><p>{s.line}</p>
                <span className="go">Learn more <Icon name="arrow" className="mk-flip" /></span>
              </Link>
            ))}
            <Link className="card link-card" href="/courses/leading-by-coaching">
              <span className="kind">Course · 4 Saturdays</span><h3>Leading by Coaching</h3><p>Coaching skills for managers and team leaders.</p>
              <span className="go">Learn more <Icon name="arrow" className="mk-flip" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="How we work with you" title="From first call to measurable change" />
          <ol className="how">
            <li><h3>Consultation</h3><p>We meet your HR or leadership team to understand your goals and people.</p></li>
            <li><h3>Proposal</h3><p>We suggest coaches, format and length, with clear measures of success.</p></li>
            <li><h3>Coaching</h3><p>Sessions online, or on site in Islamabad or Riyadh.</p></li>
            <li><h3>Review</h3><p>We report progress against the goals we agreed, while individual sessions stay confidential.</p></li>
          </ol>
        </div>
      </section>

      <section className="section sky">
        <div className="wrap">
          <SectionHead eyebrow="Who you’ll work with" title="Coaches who have led teams themselves" action={<Link className="arrow-link" href="/coaches?area=leadership">All leadership coaches <Icon name="arrow" className="mk-flip" /></Link>} />
          <div className="coach-grid">{['nayyer-abdul-rab', 'faisal-yasin-khan', 'muhammad-umair-akram'].map((s) => <CoachCard key={s} coach={getCoach(s)!} />)}</div>
        </div>
      </section>

      <section className="section" id="consultation" style={{ scrollMarginBlockStart: 80 }}>
        <div className="wrap split">
          <div>
            <span className="mk-eyebrow">Request a consultation</span>
            <h2 className="mk-h h2" style={{ marginBlockStart: 12 }}>Tell us what you’re working on</h2>
            <p className="lead-sm">We’ll reply to arrange a first conversation with your HR or leadership team. There’s no cost for this first conversation.</p>
            <ul className="tick-list mt-8">
              <li><Icon name="check" />A short call to understand your goals</li>
              <li><Icon name="check" />A proposal with coaches, format and measures</li>
              <li><Icon name="check" />Invoicing for your organisation</li>
            </ul>
          </div>
          <DemoForm id="consult" submit="Send my request" success="Thank you. Our team will contact you to arrange a first conversation."
            under="There’s no cost for this first conversation."
            fields={[
              { name: 'name', label: 'Full name', autoComplete: 'name' },
              { name: 'title', label: 'Job title' },
              { name: 'org', label: 'Organisation', autoComplete: 'organization' },
              { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email' },
              { name: 'phone', label: 'Phone', type: 'tel', optional: true, autoComplete: 'tel' },
              { name: 'country', label: 'Country', type: 'select', options: ['Pakistan', 'Saudi Arabia', 'Another country'] },
              { name: 'size', label: 'Team size', type: 'select', options: ['1–10', '11–50', '51–200', '200+'] },
              { name: 'interest', label: 'Area of interest', type: 'select', options: ['Executive coaching', 'Leadership development', 'Team coaching', 'Workshop or training', 'Not sure yet'] },
              { name: 'goal', label: 'What would you like to achieve?', type: 'textarea' },
            ]} />
        </div>
      </section>
    </>
  );
}
