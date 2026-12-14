import Link from 'next/link';
import Icon from '@/components/Icon';
import { Portrait } from '@/components/blocks';
import { areas, type AreaSlug } from '@/content/areas';
import { coachesIn } from '@/content/coaches';
import { Group, Tag } from '../Tag';
import './areas.css';

const work: AreaSlug[] = ['executive', 'leadership', 'business', 'career', 'teams', 'performance'];
const byGroup = (inWork: boolean) => areas.filter((a) => work.includes(a.slug) === inWork);

// Section 3: coaching areas.
export default function Areas() {
  return (
    <Group n={3} name="Coaching areas" now="Ten equal tiles with an icon, a name, one line and a coach count."
      why="Most people don’t know what kind of coaching they need, but they know what’s going on in their life. This section turns their situation into a short list of coaches.">

      <section className="section sx-variant">
        <div className="wrap">
          <Tag n="3.1" idea="Start from the situation, not the category. People recognise themselves in a sentence (“Feedback conversations feel awkward”) faster than in a label like “Leadership development”." from="Nervana (“Use it where you need it” chip list)" />
          <h2 className="mk-h h2">Does any of this sound like you?</h2>
          <ul className="sx3-a">
            {areas.map((a) => (
              <li key={a.slug}><Link href={`/coaching/${a.slug}`}>
                <span>“{a.situations[0].replace(/\.$/, '')}”</span>
                <small><Icon name={a.icon} /> {a.name}</small>
              </Link></li>
            ))}
          </ul>
          <div className="btn-row">
            <Link className="mk-btn" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>
            <Link className="arrow-link" href="/coaching">See all coaching areas <Icon name="arrow" className="mk-flip" /></Link>
          </div>
        </div>
      </section>

      <section className="section sx-variant sky">
        <div className="wrap">
          <Tag n="3.2" idea="Two short lists, work and life, with the faces of the coaches beside each area. Ten tiles become two easy choices, and every option shows real people, not icons." from="Function Health (category columns with “+ More” and “See all”)" />
          <h2 className="mk-h h2">What do you want to work on?</h2>
          <div className="sx3-b">
            {([['At work', true], ['In life', false]] as const).map(([label, inWork]) => (
              <div key={label}>
                <h3 className="mk-h h3">{label}</h3>
                <ul>
                  {byGroup(inWork).map((a) => {
                    const list = coachesIn(a.slug);
                    return (
                      <li key={a.slug}><Link href={`/coaching/${a.slug}`}>
                        <span className="name"><b>{a.name}</b><small>{a.line}</small></span>
                        <span className="sr-only">, {list.length} coaches</span><span className="faces" aria-hidden="true">{list.slice(0, 3).map((c) => <Portrait key={c.slug} coach={c} />)}</span>
                        <Icon name="arrow" className="mk-flip" />
                      </Link></li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section sx-variant">
        <div className="wrap sx3-c">
          <div>
            <Tag n="3.3" idea="Open an area to see what it sounds like, what changes, and who can help, without leaving the home page. The answer and the next step are in one place." from="Institute of Health (module cards with an overview and “Explore”)" />
            <h2 className="mk-h h2">Find your starting point.</h2>
            <p className="lead-sm">Open the one closest to what’s on your mind.</p>
            <Link className="mk-btn secondary" href="/match" style={{ marginBlockStart: 'var(--space-6)' }}>Not sure? Take the 90-second match</Link>
          </div>
          <div className="faq">
            {areas.map((a, i) => {
              const list = coachesIn(a.slug);
              return (
                <details key={a.slug} open={i === 0}>
                  <summary><span className="sx3-c-sum"><Icon name={a.icon} /> {a.name}</span><Icon name="plus" /></summary>
                  <div className="sx3-c-body">
                    <p className="sx3-c-h">{a.heading}</p>
                    <ul className="tick-list">{a.outcomes.map((o) => <li key={o}><Icon name="check" />{o}</li>)}</ul>
                    <div className="sx3-c-foot">
                      <span className="faces" aria-hidden="true">{list.slice(0, 4).map((c) => <Portrait key={c.slug} coach={c} />)}</span>
                      <Link className="arrow-link" href={`/coaching/${a.slug}`}>See {list.length > 1 ? `${list.length} coaches` : 'the coach'} <Icon name="arrow" className="mk-flip" /></Link>
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>
    </Group>
  );
}
