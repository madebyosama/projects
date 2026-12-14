import Link from 'next/link';
import Icon from '@/components/Icon';
import { coaches } from '@/content/coaches';
import { Group, Tag } from '../Tag';
import './closing.css';

// Section 10: the closing band.
export default function Closing() {
  const faces = coaches.filter((c) => c.photo);
  return (
    <Group n={10} name="Closing band" now="Navy band: “Your next step can be a small one.”, Find my coach and Browse all coaches, and “Free, no payment, no commitment.”"
      why="The last thing people see before the footer. It asks once more, for the visitors who scrolled the whole page and still haven’t acted, and removes the last worry: cost.">

      <section className="sx-variant sx10-a" data-theme="navy">
        <img src="/images/mumkin/hero-nayyer.webp" alt="" loading="lazy" />
        <div className="wrap">
          <Tag n="10.1" idea="A real coaching photo behind the words, a quiet lead-in line, then the big promise. The three reassurances answer the three worries (cost, time, format) right next to the button." from="Institute of Health (lead-in line, big two-line headline, one button)" />
          <p className="sx10-a-lead">Clarity starts with one conversation.</p>
          <h2 className="mk-h display">Your next step can be a small one.</h2>
          <div className="btn-row"><Link className="mk-btn" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link></div>
          <ul className="sx10-a-ticks">
            <li><Icon name="check" /> Free first call, no payment</li>
            <li><Icon name="clock" /> 6 questions, about 90 seconds</li>
            <li><Icon name="video" /> Online, by phone or in person</li>
          </ul>
        </div>
      </section>

      <section className="section sx-variant sx10-b" data-theme="navy">
        <div className="wrap">
          <Tag n="10.2" idea="End on faces, not shapes. Real coaches next to the button turn “book a call” into “talk to one of these people”." from="Mave Health (one-line promise, button, small reassurance line)" />
          <div className="sx10-b-row">
            <div className="sx10-b-faces" aria-hidden="true">{faces.map((c) => <img key={c.slug} src={c.photo} alt="" loading="lazy" />)}</div>
            <div>
              <h2 className="mk-h h1">Not sure where to start? Start with a conversation.</h2>
              <p className="lead">{coaches.length} coaches, one free first call. Talk through what you want to change and see if it feels right.</p>
            </div>
            <div className="sx10-b-cta">
              <Link className="mk-btn" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>
              <p className="mk-cap">No payment, no commitment.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sx-variant">
        <div className="sx10-c">
          <div className="sx10-c-half" data-theme="navy">
            <Tag n="10.3" idea="Two doors at the end: one for you, one for your organisation. Business visitors who scrolled past the band get a last, direct way in." from="Bevel (“Ready When You Are”, a short nudge and one clear action)" />
            <span className="mk-eyebrow">For you</span>
            <h2 className="mk-h h2">Ready when you are.</h2>
            <p className="lead">Your first conversation is free, with no obligation to continue.</p>
            <div className="btn-row"><Link className="mk-btn" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link></div>
          </div>
          <div className="sx10-c-half sky">
            <span className="mk-eyebrow">For your organisation</span>
            <h2 className="mk-h h2">Coaching for your leaders and teams.</h2>
            <p className="lead">A short call with your HR or leadership team to understand your goals. No cost.</p>
            <div className="btn-row"><Link className="mk-btn secondary" href="/for-business#consultation">Request a consultation <Icon name="arrow" className="mk-flip" /></Link></div>
          </div>
        </div>
      </section>
    </Group>
  );
}
