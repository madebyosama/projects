import Link from 'next/link';
import Icon from '@/components/Icon';
import { Group, Tag } from '../Tag';
import './business.css';

const offers = [
  ['Executive coaching', 'One-to-one coaching for senior leaders, confidential and goal-based.'],
  ['Stakeholder Centered Coaching', 'The Marshall Goldsmith method for lasting behaviour change, with input from the leader’s colleagues.'],
  ['Leadership development', 'Coaching and the Leading by Coaching workshop for managers.'],
  ['Team coaching and workshops', 'Team Effectiveness, Engage Smart and Lead SMART workshops for teams that need to work better together.'],
  ['Emotional intelligence assessment', 'The EQ-i 2.0 for a leader or a whole team, then a plan to develop it.'],
];

// Section 7: coaching for organisations.
export default function Business() {
  return (
    <Group n={7} name="Coaching for organisations" now="A navy band: headline, three ticks, one button and a team workshop photo with a quote-tag."
      why="Tells HR and leadership readers that Mumkin works with companies too, and gets them to a free consultation. It has to speak their language: problems in their teams, not coaching jargon.">

      <section className="section sx-variant band" data-theme="navy">
        <div className="wrap sx7-a">
          <div>
            <Tag n="7.1" idea="Starts with the problems an HR lead recognises, not with what Mumkin sells. A reader who nods at one line is ready for the button." from="Health+ (Corporate Care block: photo, the company’s problem, one button)" />
            <span className="mk-eyebrow">For HR and leadership teams</span>
            <h2 className="mk-h display" style={{ marginBlockStart: 16 }}>Sound familiar?</h2>
            <ul className="sx7-a-list">
              {['New leaders who need to lead people, not just tasks', 'Teams that don’t trust each other or work in silos', 'Change programmes that stall because people don’t come along']
                .map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className="btn-row">
              <Link className="mk-btn" href="/for-business#consultation">Talk to us about your team <Icon name="arrow" className="mk-flip" /></Link>
            </div>
            <p className="mk-cap" style={{ marginBlockStart: 12 }}>A short call to understand your goals. No cost.</p>
          </div>
          <img className="sx7-a-img" src="/images/mumkin/nayyer-flipchart.webp" alt="Nayyer Abdul Rab writing money, culture and fear of change on a flipchart in a workshop" loading="lazy" />
        </div>
      </section>

      <section className="section sx-variant sky">
        <div className="wrap">
          <Tag n="7.2" idea="The programmes themselves, as a numbered list that opens on hover or tap. Concrete names (Stakeholder Centered Coaching, EQ-i 2.0) are what a buyer searches for and forwards to a manager." from="Roveia (“Trusted by…” rows that reveal a description)" />
          <div className="sx7-b">
            <div>
              <span className="mk-eyebrow">Coaching for organisations</span>
              <h2 className="mk-h h2" style={{ marginBlockStart: 12 }}>Grow the people who grow your business.</h2>
              <p className="lead-sm">Programmes shaped around your goals after a first conversation. Online, or on site in Islamabad and Riyadh.</p>
              <div className="btn-row">
                <Link className="mk-btn" href="/for-business#consultation">Request a consultation <Icon name="arrow" className="mk-flip" /></Link>
                <Link className="arrow-link" href="/for-business">See all programmes <Icon name="arrow" className="mk-flip" /></Link>
              </div>
            </div>
            <ol className="sx7-b-list">
              {offers.map(([t, d], i) => (
                <li key={t}><details name="sx7-b" open={i === 0}><summary><span className="n">{String(i + 1).padStart(2, '0')}</span>{t}<Icon name="plus" /></summary><p>{d}</p></details></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section sx-variant band" data-theme="navy">
        <div className="wrap">
          <Tag n="7.3" idea="Shows the buying process (consultation, proposal, coaching, review) so a manager can picture it before asking. The confidentiality line answers the question every HR lead has." from="Function Health (numbered steps + button) on a Health+ style photo band" />
          <div className="sx7-c">
            <img src="/images/mumkin/faisal-presenting.webp" alt="Faisal Yasin Khan presenting to a group" loading="lazy" />
            <div>
              <h2 className="mk-h h2">From first call to measurable change</h2>
              <ol className="sx7-c-steps">
                <li><b>Consultation</b> with your HR or leadership team</li>
                <li><b>Proposal</b> with coaches, format and measures of success</li>
                <li><b>Coaching</b> online, or on site in Islamabad or Riyadh</li>
                <li><b>Review</b> against the goals you agreed</li>
              </ol>
              <p className="sx7-c-note"><Icon name="shield" /> Individual sessions stay confidential. You see progress, not private conversations.</p>
              <div className="btn-row"><Link className="mk-btn" href="/for-business#consultation">Book the consultation <Icon name="arrow" className="mk-flip" /></Link></div>
            </div>
          </div>
        </div>
      </section>
    </Group>
  );
}
