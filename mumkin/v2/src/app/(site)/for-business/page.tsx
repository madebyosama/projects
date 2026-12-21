import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import Link from 'next/link';
import Video from '@/components/Video';
import Shorts, { shortsFor } from '@/components/Shorts';
import { AreaTile, ClosingBand, SectionHead } from '@/components/blocks';
import { areas } from '@/content/areas';
import { coachesIn, getCoach } from '@/content/coaches';
import TurningPoints from '@/components/TurningPoints';
import { site } from '@/content/site';
import { takeTurns } from '@/lib/turns';

export const metadata: Metadata = {
  title: 'For Organisations: Your strategy runs on people. We coach them.',
  description: 'Coaching and workshops for leaders and teams, worldwide. Tell us your goals and we’ll design a programme around them.',
};


export default function ForBusiness() {
  return (
    <>
      <section className="stage-hero lead-hero" data-theme="navy">
        <img className="lead-hero-photo" src="/images/mumkin/umair-coaching.webp" alt="" />
        <div className="wrap">
          <div className="lead-hero-text">
            <h1 className="mk-h display">Your strategy runs on people. We coach them.</h1>
            <p className="lead">Executive, leadership and team coaching for organisations that need their people to lead change, decide well and work as one.</p>
            <div className="btn-row"><Link className="mk-btn" href="/talk">Request a consultation <Icon name="arrow" className="mk-flip" /></Link></div>
          </div>
          <ul className="lead-hero-ways">
            <li><b>Leaders</b>One-to-one executive coaching</li>
            <li><b>Teams</b>Workshops that build trust and pace</li>
            <li><b>Culture</b>Managers trained to coach their people</li>
          </ul>
        </div>
      </section>

      {/* Copied from the old home page (also kept in /archive). */}
      <TurningPoints title="Leaders call us at a turning point." />


      <section className="section">
        <div className="wrap">
          <SectionHead title="From first call to measurable change" />
          <ol className="how">
            <li><h3>Consultation</h3><p>We meet your HR or leadership team to understand your goals and people.</p></li>
            <li><h3>Proposal</h3><p>We suggest coaches, format and length, with clear measures of success.</p></li>
            <li><h3>Coaching</h3><p>Sessions online, or on site with your team.</p></li>
            <li><h3>Review</h3><p>We report progress against the goals we agreed, while individual sessions stay confidential.</p></li>
          </ol>
        </div>
      </section>

      <section className="section sky"><div className="wrap">
        <SectionHead title="What do you want to work on?" text="Pick the area closest to your situation. You’ll see the coaches who work on it."
          action={<Link className="arrow-link" href="/coaching">See all coaching areas <Icon name="arrow" className="mk-flip" /></Link>} />
        <div className="area-grid">{areas.map((a) => <AreaTile key={a.slug} area={a} count={coachesIn(a.slug).length} />)}</div>
      </div></section>

      <section className="section"><div className="wrap">
        <SectionHead title="See our coaches at work" text="Short talks and full workshops on the Mumkin YouTube channel." />
        <div className="video-grid">
          {takeTurns(site.videos, (v) => v.coaches[0]).slice(0, 3).map((v) => <Video key={v.id} {...v} by={v.coaches.map((c) => getCoach(c)?.name).filter(Boolean).join(' and ')} />)}
        </div>
        <h3 className="mk-h h3" style={{ marginBlock: '48px 20px' }}>In a minute</h3>
        <Shorts list={shortsFor(() => true)} />
      </div></section>

      <ClosingBand title="Start with one conversation." text="Tell us what you’re working on. We’ll suggest the coaches and the format that fit your team." cta={['Talk to us', '/talk']} />
    </>
  );
}
