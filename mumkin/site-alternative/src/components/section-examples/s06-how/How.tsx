import Link from 'next/link';
import Icon from '@/components/Icon';
import { Group, Tag } from '../Tag';
import './how.css';

const steps = [
  ['Find your coach', 'Answer 6 quick questions and see your 3 best matches, or browse every profile.', '6 questions · about 90 seconds'],
  ['Talk, free', 'Tell your coach what you want to change and see if it feels right.', 'Free · no payment, no commitment'],
  ['Make a plan', 'Together you set clear goals and a session rhythm that suits you.', 'Your goals, your pace'],
  ['Keep moving', 'Regular sessions help you act, stay focused and stay accountable.', '60-minute sessions · about four months'],
];

// Section 6: how it works.
export default function How() {
  return (
    <Group n={6} name="How it works" now="Four numbered steps in a row, with a small note on length and payment underneath. No button."
      why="Takes the fear out of a first step people have never taken: what happens, what it costs, how long it lasts. It should end with the button, because that’s when the reader is ready.">

      <section className="section sx-variant">
        <div className="wrap sx6-a">
          <div>
            <Tag n="6.1" idea="Steps with their cost and time printed on each one, beside a real session photo, and two buttons at the end. Answers “how long, how much?” before anyone has to ask." from="Function Health (“Testing is easy”: numbered steps, then two buttons)" />
            <h2 className="mk-h h2">Four steps. The first two are free.</h2>
            <ol className="sx6-a-list">
              {steps.map(([t, d, m]) => <li key={t}><h3>{t}</h3><p>{d}</p><span>{m}</span></li>)}
            </ol>
            <div className="btn-row">
              <Link className="mk-btn" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>
              <Link className="mk-btn secondary" href="/faq">Questions about coaching</Link>
            </div>
            <p className="fine">Paid sessions are booked online and paid by bank transfer.</p>
          </div>
          <img className="sx6-a-img" src="/images/mumkin/umair-coaching.webp" alt="Muhammad Umair Akram in a coaching session" loading="lazy" />
        </div>
      </section>

      <section className="section sx-variant sky">
        <div className="wrap">
          <Tag n="6.2" idea="Told as time, not steps: what today, this week, the first month and month four look like. Open one at a time, so it reads like a story of change." from="Mave Health (“From good days to great weeks”: Day 1 / Week 1 / Week 4 / Week 8+)" />
          <h2 className="mk-h h2">What the next four months could look like</h2>
          <div className="sx6-b">
            {[['Today', 'Answer 6 questions and meet your 3 best-matched coaches. Or browse them all.'],
              ['This week', 'A free first conversation. Talk through what you want to change and see if it feels right.'],
              ['The first month', 'You and your coach agree clear goals and a session rhythm that suits you.'],
              ['Around month four', 'Regular 60-minute sessions have helped you act, stay focused and stay accountable.']].map(([t, d], i) => (
              <details key={t} name="sx6-b" open={i === 0}>
                <summary><span className="n">{String(i + 1).padStart(2, '0')}</span>{t}<Icon name="plus" /></summary>
                <p>{d}</p>
              </details>
            ))}
          </div>
          <div className="btn-row"><Link className="mk-btn" href="/match">Start with today <Icon name="arrow" className="mk-flip" /></Link></div>
        </div>
      </section>

      <section className="section sx-variant">
        <div className="wrap">
          <Tag n="6.3" idea="Three big steps instead of four: plan-making is part of coaching, so it doesn’t need its own step. Fewer, bigger words read in a glance on a phone." from="Roveia (“3 Step Growth Program”)" />
          <ol className="sx6-c">
            <li><b>Answer</b><span>6 questions, 90 seconds.</span></li>
            <li><b>Talk</b><span>A free first call with your match.</span></li>
            <li><b>Grow</b><span>60-minute sessions, at your pace.</span></li>
          </ol>
          <div className="btn-row center"><Link className="mk-btn" href="/match">Answer the 6 questions <Icon name="arrow" className="mk-flip" /></Link></div>
          <p className="fine center">Free, no payment, no commitment until you choose to start.</p>
        </div>
      </section>
    </Group>
  );
}
