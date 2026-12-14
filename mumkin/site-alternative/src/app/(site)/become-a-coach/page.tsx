import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import DemoForm from '@/components/DemoForm';
import { SectionHead } from '@/components/blocks';
import { areas } from '@/content/areas';

export const metadata: Metadata = {
  title: 'Become a Coach | Join the Mumkin Coaching Network',
  description: 'Are you a trained coach in Pakistan, Saudi Arabia or beyond? Apply to join Mumkin’s network and reach clients looking for your expertise.',
};

export default function BecomeACoach() {
  return (
    <>
      <section className="page-hero sky">
        <div className="wrap split" style={{ alignItems: 'center' }}>
          <div>
            <span className="mk-eyebrow">For coaches</span>
            <h1 className="mk-h display">Do your best coaching. We’ll help clients find you.</h1>
            <p className="lead">Mumkin is a network of coaches working with individuals and organisations. If you’re a trained coach who wants more of the right clients, let’s talk.</p>
            <div className="btn-row"><a className="mk-btn" href="#apply">Apply to join <Icon name="arrow" className="mk-flip" /></a></div>
            <p className="mk-cap" style={{ marginBlockStart: 12 }}>About 10 minutes.</p>
          </div>
          <div className="band-media"><img src="/images/mumkin/faisal-presenting.webp" alt="Faisal Yasin Khan presenting at a Mumkin event" style={{ borderRadius: 'var(--radius-lg)' }} /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <SectionHead eyebrow="Why join" title="What you get" />
            <ul className="tick-list" style={{ fontSize: 17 }}>
              {['A profile that helps clients understand who you help and book you', 'Clients from Mumkin’s individual and business work', 'A community of coaches to learn from', 'The chance to run courses and workshops'].map((x) => <li key={x}><Icon name="check" />{x}</li>)}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="Who we’re looking for" title="What we ask" />
            <ul className="tick-list" style={{ fontSize: 17 }}>
              {['Recognised coach training', 'Coaching experience', 'A clear focus: the people and situations you coach best', 'Commitment to confidentiality and professional ethics'].map((x) => <li key={x}><Icon name="shield" />{x}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section sky">
        <div className="wrap">
          <SectionHead eyebrow="How it works" title="Four steps to joining" />
          <ol className="how">
            <li><h3>Apply</h3><p>Tell us about your training, experience and focus. It takes about 10 minutes.</p></li>
            <li><h3>Review</h3><p>We read every application personally.</p></li>
            <li><h3>Conversation</h3><p>If it looks like a fit, we’ll arrange a call.</p></li>
            <li><h3>Join</h3><p>We agree terms, build your profile and welcome you to the network.</p></li>
          </ol>
        </div>
      </section>

      <section className="section" id="apply" style={{ scrollMarginBlockStart: 80 }}>
        <div className="wrap" style={{ maxInlineSize: 920 }}>
          <SectionHead eyebrow="Apply to join" title="Tell us about your coaching" />
          <DemoForm id="apply-form" submit="Send my application" success="Thanks for applying. We’ll read your application and reply soon."
            under="We review every application personally. Applying doesn’t guarantee a place in the network."
            fields={[
              { name: 'name', label: 'Full name', autoComplete: 'name' },
              { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
              { name: 'phone', label: 'Phone or WhatsApp', type: 'tel', autoComplete: 'tel' },
              { name: 'city', label: 'City and country' },
              { name: 'areas', label: 'Coaching areas (choose up to 3)', type: 'checks', max: 3, options: areas.map((a) => a.name) },
              { name: 'training', label: 'Coach training and certifications', type: 'textarea' },
              { name: 'credential', label: 'Credential number', optional: true },
              { name: 'years', label: 'Years coaching', type: 'select', options: ['Under 2', '2 to 5', '5 to 10', 'More than 10'] },
              { name: 'langs', label: 'Languages you coach in' },
              { name: 'link', label: 'LinkedIn or website', optional: true },
              { name: 'why', label: 'Why Mumkin?', type: 'textarea' },
              { name: 'cv', label: 'Upload CV', type: 'file', optional: true, full: true },
            ]} />
        </div>
      </section>
    </>
  );
}
