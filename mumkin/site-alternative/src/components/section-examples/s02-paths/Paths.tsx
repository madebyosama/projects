import Link from 'next/link';
import Icon from '@/components/Icon';
import { Group, Tag } from '../Tag';
import './paths.css';

// Section 2: three ways in (individuals, organisations, coaches).
export default function Paths() {
  return (
    <Group n={2} name="Three ways in" now="Three equal text cards: For you, For your organisation, For coaches."
      why="Sends each of three audiences to its own path in one glance. Most visitors are individuals, so the other two paths should be easy to find without competing with “Find my coach”.">

      <section className="section sx-variant">
        <div className="wrap">
          <Tag n="2.1" idea="Photo cards: each audience sees itself in a real Mumkin photo. The card for individuals is wider because most visitors are individuals." from="Health+ (Adults / Children / Corporate blocks with photos)" />
          <h2 className="mk-h h2">Who is the coaching for?</h2>
          <div className="sx2-a">
            <Link href="/match" className="sx2-a-card big">
              <img src="/images/mumkin/umair-coaching.webp" alt="" loading="lazy" />
              <span className="sx2-a-body"><span className="mk-eyebrow">For me</span><b>A coach for a decision, a role or a season of life.</b><span className="arrow-link">Find my coach <Icon name="arrow" className="mk-flip" /></span></span>
            </Link>
            <Link href="/for-business" className="sx2-a-card">
              <img src="/images/mumkin/nayyer-teaching.webp" alt="" loading="lazy" />
              <span className="sx2-a-body"><span className="mk-eyebrow">For my team</span><b>Coaching and workshops for leaders and teams.</b><span className="arrow-link">For organisations <Icon name="arrow" className="mk-flip" /></span></span>
            </Link>
            <Link href="/become-a-coach" className="sx2-a-card">
              <img src="/images/mumkin/faisal-presenting.webp" alt="" loading="lazy" />
              <span className="sx2-a-body"><span className="mk-eyebrow">I’m a coach</span><b>Join a network that brings you the right clients.</b><span className="arrow-link">Become a coach <Icon name="arrow" className="mk-flip" /></span></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section sx-variant sky">
        <div className="wrap">
          <Tag n="2.2" idea="One sentence to finish: “I’m looking for coaching for…” with three big answers. It reads like the start of a conversation, not a menu." from="Health+ enquiry form (Individual / Company toggle)" />
          <p className="sx2-b-q">I’m looking for coaching for…</p>
          <ul className="sx2-b">
            <li><Link href="/match"><span>myself</span><small>Free first call · 6 questions to your match</small><Icon name="arrow" className="mk-flip" /></Link></li>
            <li><Link href="/for-business"><span>my team or company</span><small>Executive, leadership and team coaching</small><Icon name="arrow" className="mk-flip" /></Link></li>
            <li><Link href="/become-a-coach"><span>others. I’m a coach.</span><small>Join the Mumkin network</small><Icon name="arrow" className="mk-flip" /></Link></li>
          </ul>
        </div>
      </section>

      <section className="sx-variant">
        <div className="wrap" style={{ paddingBlock: 'var(--space-8)' }}>
          <Tag n="2.3" idea="Smallest option: drop the section and keep one quiet line under the hero. The hero already serves individuals; the other two audiences only need a signpost, and the menu has “For organisations”." />
          <p className="sx2-c">
            <span>Here for your team? <Link className="arrow-link" href="/for-business">Coaching for organisations <Icon name="arrow" className="mk-flip" /></Link></span>
            <span>Are you a coach? <Link className="arrow-link" href="/become-a-coach">Join the network <Icon name="arrow" className="mk-flip" /></Link></span>
          </p>
        </div>
      </section>
    </Group>
  );
}
