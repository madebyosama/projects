import Link from 'next/link';
import { areas } from '@/content/areas';
import Icon from '@/components/Icon';
import Tag from '../Tag';
import './concept-a.css';

// A: lead with the visitor's situation, not with us.
export default function ConceptA() {
  const picks = ['career', 'leadership', 'parenting', 'wellbeing', 'business', 'mindset'].map((s) => areas.find((a) => a.slug === s)!);
  return (
    <section className="hc hc-a" aria-labelledby="hc-a-title">
      <div className="wrap">
        <Tag name="A" idea="Start from the visitor’s situation: one tap to the right coaches." />
        <span className="mk-eyebrow">Coaching in Islamabad, Riyadh and online</span>
        <h2 id="hc-a-title" className="hc-title">What would you like to change?</h2>
        <p className="lead">Pick what’s closest. You’ll see the coaches who work on it, and your first call is free.</p>
        <ul className="hc-a-grid">
          {picks.map((a) => (
            <li key={a.slug}>
              <Link href={`/coaching/${a.slug}`}>
                <span className="ic"><Icon name={a.icon} /></span>
                <span><b>{a.name}</b><small>{a.line}</small></span>
                <Icon name="arrow" className="mk-flip go" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="hc-a-more">Not sure? <Link className="text-link" href="/match">Answer 6 quick questions</Link> and get your top 3 coaches.</p>
      </div>
    </section>
  );
}
