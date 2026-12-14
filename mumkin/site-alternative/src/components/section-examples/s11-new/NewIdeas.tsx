import Link from 'next/link';
import Icon from '@/components/Icon';
import { coaches } from '@/content/coaches';
import { site } from '@/content/site';
import { Group, Tag } from '../Tag';
import './new.css';

// Word for word from app/(site)/faq/page.tsx: the six questions that stop people booking. Keep in step if the FAQ changes.
const firstQuestions: [string, string][] = [
  ['Is the first call really free?', 'Yes. One free first conversation per person, with no obligation to continue.'],
  ['How is coaching different from therapy or counselling?', 'Coaching looks forward, at goals and actions. Therapy helps with mental health conditions and healing from the past. If you’re struggling to cope, please speak to a doctor or mental health professional first.'],
  ['How much does coaching cost?', 'Each coach sets their own price, shown on their profile in PKR and SAR.'],
  ['Is what I share confidential?', 'Yes. What you discuss stays between you and your coach.'],
  ['Online or in person?', 'Most sessions are online by video or phone. Some coaches also meet in person in Islamabad or Riyadh. Each profile shows what the coach offers.'],
  ['Can I choose a woman or a man as my coach?', 'Yes. Use the filter in the coach directory or the question in Find my match.'],
];

// Sections 11 to 13: new sections the home page doesn't have yet.
export default function NewIdeas() {
  return (
    <>
      <Group n={11} name="New: questions people ask first" now="Not on the home page. The answers live on /faq, two clicks away."
        why="Cost, privacy and “is this therapy?” are what stop people booking. Answering them on the home page, next to a way to ask a person, removes the last reasons to wait.">
        <section className="section sx-variant">
          <div className="wrap sx11">
            <aside className="sx11-side">
              <Tag n="11.1" idea="The six questions that block a first booking, answered in place. A sticky box keeps a human contact in view while people read." from="Institute of Health (sticky “Need help? Get in touch” box beside a plus-icon FAQ)" />
              <h2 className="mk-h h2">Questions people ask first</h2>
              <div className="sx11-box">
                <b>Still unsure? Talk to us.</b>
                <p>We’ll help you find the right coach, or answer anything not listed here.</p>
                <a className="arrow-link" href={`mailto:${site.email}`}><Icon name="mail" /> {site.email}</a>
                <a className="arrow-link" href={`tel:${site.phone.replace(/\s/g, '')}`}><Icon name="phone" /> {site.phone}</a>
                <Link className="mk-btn secondary" href="/faq">All questions</Link>
              </div>
            </aside>
            <div className="faq">
              {firstQuestions.map(([q, a]) => (
                <details key={q}><summary>{q}<Icon name="plus" /></summary><p>{a}</p></details>
              ))}
            </div>
          </div>
        </section>
      </Group>

      <Group n={12} name="New: the free first call" now="Mentioned in small print (“Your first call is free”) under buttons across the page."
        why="The free call is Mumkin’s strongest offer and it’s hidden in captions. A band of its own says what happens on the call and that nothing is owed after it.">
        <section className="section sx-variant sky">
          <div className="wrap">
            <Tag n="12.1" idea="Turn the caption into a promise: talk first, decide after. Three plain steps say exactly what the free call is, so booking it feels safe." from="Mave Health (“Live with Mave for a month. Decide after.” with three icon points)" />
            <div className="sx12">
              <div>
                <span className="mk-eyebrow">Our promise</span>
                <h2 className="mk-h display">Talk first. Decide after.</h2>
                <p className="lead">Your first conversation with a Mumkin coach is free. One per person, no payment, no obligation to continue.</p>
                <div className="btn-row">
                  <Link className="mk-btn" href="/match">Book my free call <Icon name="arrow" className="mk-flip" /></Link>
                  <Link className="arrow-link" href="/coaches">Choose from {coaches.length} coaches <Icon name="arrow" className="mk-flip" /></Link>
                </div>
              </div>
              <ol className="sx12-steps">
                <li><span className="ic"><Icon name="search" /></span><div><b>Pick a coach</b><p>Answer 6 quick questions for your 3 best matches, or browse every profile.</p></div></li>
                <li><span className="ic"><Icon name="chat" /></span><div><b>Talk it through, free</b><p>Say what you want to change and see if it feels right.</p></div></li>
                <li><span className="ic"><Icon name="shield" /></span><div><b>Decide in your own time</b><p>Carry on with paid sessions only if you want to. What you share stays between you and your coach.</p></div></li>
              </ol>
            </div>
          </div>
        </section>
      </Group>

      <Group n={13} name="New: coaching, therapy or mentoring?" now="Not on the home page. One FAQ answer covers it."
        why="In Pakistan and Saudi Arabia many people have never had a coach. If they can’t tell coaching from therapy or advice, they won’t book. A short table lets them decide in seconds, and sends anyone who needs therapy to the right help.">
        <section className="section sx-variant">
          <div className="wrap">
            <Tag n="13.1" idea="A three-column comparison in plain words. It explains coaching by contrast and is honest about when coaching is not the right help." from="Function Health (“Not your average checkup” comparison table)" />
            <span className="mk-eyebrow">New to coaching?</span>
            <h2 className="mk-h h2">Coaching, therapy, mentoring: what’s the difference?</h2>
            <div className="sx13-wrap">
              <table className="sx13">
                <caption className="sr-only">How coaching compares with therapy and mentoring</caption>
                <thead><tr><td /><th scope="col" className="us">Coaching</th><th scope="col">Therapy or counselling</th><th scope="col">Mentoring</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Looks at</th><td className="us">Where you want to go, and the next steps</td><td>Mental health, and healing from the past</td><td>The mentor’s own path and experience</td></tr>
                  <tr><th scope="row">Who has the answers</th><td className="us">You. Your coach asks questions and offers tools</td><td>Shared, guided by a trained clinician</td><td>Mostly the mentor, through advice</td></tr>
                  <tr><th scope="row">Right for you when</th><td className="us">There’s something you want to change and you’re ready to work on it</td><td>You’re struggling to cope day to day</td><td>You want to learn from someone a few steps ahead</td></tr>
                </tbody>
              </table>
            </div>
            <p className="fine">If you’re struggling to cope, please speak to a doctor or mental health professional first.</p>
            <div className="btn-row">
              <Link className="mk-btn" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>
              <Link className="arrow-link" href="/faq">More about how coaching works <Icon name="arrow" className="mk-flip" /></Link>
            </div>
          </div>
        </section>
      </Group>
    </>
  );
}
