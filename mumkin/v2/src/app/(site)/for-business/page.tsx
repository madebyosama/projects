import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import DemoForm from '@/components/DemoForm';
import Heard from '@/components/Heard';
import { SectionHead } from '@/components/blocks';
import { getCoach } from '@/content/coaches';

export const metadata: Metadata = {
  title: 'For Leaders: Your strategy runs on people. We coach them.',
  description: 'Coaching and workshops for leaders and teams, worldwide. Tell us your goals and we’ll design a programme around them.',
};


export default function ForBusiness() {
  return (
    <>
      <section className="stage-hero lead-hero" data-theme="navy">
        <img className="lead-hero-photo" src="/images/mumkin/nayyer-flipchart.webp" alt="" />
        <div className="wrap">
          <div className="lead-hero-text">
            <h1 className="mk-h display">Your strategy runs on people. We coach them.</h1>
            <p className="lead">Executive, leadership and team coaching for organisations that need their people to lead change, decide well and work as one.</p>
            <div className="btn-row"><a className="mk-btn" href="#consultation">Request a consultation <Icon name="arrow" className="mk-flip" /></a></div>
          </div>
          <ul className="lead-hero-ways">
            <li><b>Leaders</b>One-to-one executive coaching</li>
            <li><b>Teams</b>Workshops that build trust and pace</li>
            <li><b>Culture</b>Managers trained to coach their people</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead title="You’ve heard this before." text="What leaders tell us in the first conversation. Tap one to see what coaching changes." />
          <Heard />
        </div>
      </section>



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

      <section className="section" id="consultation" style={{ scrollMarginBlockStart: 80 }}>
        <div className="wrap split">
          <div>
            <h2 className="mk-h h2" style={{ marginBlockStart: 12 }}>Tell us what you’re working on</h2>
            <p className="lead-sm">We’ll reply to arrange a first conversation with your HR or leadership team.</p>
            <ul className="tick-list mt-8">
              <li><Icon name="check" />A short call to understand your goals</li>
              <li><Icon name="check" />A proposal with coaches, format and measures</li>
              <li><Icon name="check" />Invoicing for your organisation</li>
            </ul>
          </div>
          <DemoForm id="consult" stepped submit="Send my request" success="Thank you. Our team will contact you to arrange a first conversation."
            fields={[
              { name: 'goal', label: 'What would you like to achieve?', type: 'textarea' },
              { name: 'name', label: 'Full name', autoComplete: 'name' },
              { name: 'title', label: 'Job title' },
              { name: 'org', label: 'Organisation', autoComplete: 'organization' },
              { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email' },
              { name: 'phone', label: 'Phone', type: 'tel', optional: true, autoComplete: 'tel' },
              { name: 'country', label: 'Country', type: 'select', options: ['Pakistan', 'Saudi Arabia', 'Another country'] },
              { name: 'size', label: 'Team size', type: 'select', options: ['1–10', '11–50', '51–200', '200+'] },
              { name: 'interest', label: 'Area of interest', type: 'select', options: ['Executive coaching', 'Leadership development', 'Team coaching', 'Workshop or training', 'Not sure yet'] },
            ]} />
        </div>
      </section>
    </>
  );
}
