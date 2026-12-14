import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import DemoForm from '@/components/DemoForm';
import { PageHero } from '@/components/blocks';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: 'Contact Mumkin | Islamabad, Riyadh & Online',
  description: 'Questions about coaching, workshops or working with Mumkin? Send us a message and we’ll get back to you quickly.',
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s talk." text="Not sure where to start, or have a question before you book? Send us a message and a real person will reply.">
        <div className="card-grid mt-8">
          {[['search', 'Looking for a coach?', 'Find my coach', '/match'], ['briefcase', 'For your organisation?', 'Request a consultation', '/for-business#consultation'], ['users', 'Want to join us?', 'Apply to join', '/become-a-coach']].map(([ic, q, l, h]) => (
            <Link key={h} href={h} className="card" style={{ textDecoration: 'none', display: 'flex', gap: 16, alignItems: 'center' }}>
              <span className="ic" style={{ margin: 0, background: 'var(--surface-sky)' }}><Icon name={ic} /></span>
              <span><span className="mk-muted" style={{ display: 'block', fontSize: 14 }}>{q}</span><b className="arrow-link">{l} <Icon name="arrow" className="mk-flip" /></b></span>
            </Link>
          ))}
        </div>
      </PageHero>
      <section className="section">
        <div className="wrap split">
          <DemoForm id="contact" submit="Send my message" success="Thanks, your message is with us. We’ll reply soon."
            fields={[
              { name: 'name', label: 'Full name', autoComplete: 'name' },
              { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
              { name: 'phone', label: 'Phone or WhatsApp', type: 'tel', optional: true, autoComplete: 'tel' },
              { name: 'about', label: 'I’m asking about', type: 'select', options: ['Coaching for myself', 'Coaching for my organisation', 'A workshop', 'A book', 'Joining as a coach', 'Something else'] },
              { name: 'message', label: 'Your message', type: 'textarea' },
            ]} />
          <div style={{ display: 'grid', gap: 24 }}>
            <h2 className="mk-h h3">Other ways to reach us</h2>
            <a className="card" href={`mailto:${site.email}`} style={{ textDecoration: 'none', display: 'flex', gap: 16 }}><span className="ic" style={{ margin: 0 }}><Icon name="mail" /></span><span><b style={{ display: 'block', color: 'var(--heading)' }}>Email</b><span className="mk-muted">{site.email}</span></span></a>
            <a className="card" href={`tel:${site.phone.replace(/\s/g, '')}`} style={{ textDecoration: 'none', display: 'flex', gap: 16 }}><span className="ic" style={{ margin: 0 }}><Icon name="phone" /></span><span><b style={{ display: 'block', color: 'var(--heading)' }}>Phone and WhatsApp</b><span className="mk-muted">{site.phone}</span></span></a>
            {site.offices.map((o) => (
              <div key={o.city} className="card" style={{ display: 'flex', gap: 16 }}><span className="ic" style={{ margin: 0 }}><Icon name="pin" /></span><span><b style={{ display: 'block', color: 'var(--heading)' }}>{o.city}</b><span className="mk-muted">{o.address}</span></span></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
