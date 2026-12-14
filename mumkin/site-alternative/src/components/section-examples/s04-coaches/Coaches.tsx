import Link from 'next/link';
import Icon from '@/components/Icon';
import Carousel from '@/components/Carousel';
import { Portrait } from '@/components/blocks';
import { coaches } from '@/content/coaches';
import { Group, Tag } from '../Tag';
import './coaches.css';

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

// Section 4: the coaches.
export default function Coaches() {
  return (
    <Group n={4} name="Coaches" now="Four photo cards (the four coaches with photos) and a “Browse all coaches” button."
      why="People book a person, not a service. Seeing real faces, who each coach helps and when they’re free is what makes a stranger feel safe enough to book a first call.">

      <section className="section sx-variant">
        <div className="wrap">
          <Tag n="4.1" idea="Every coach, not four, in the arch portrait crop from the brand. Each card answers “is this for me?” and “when can I talk?”, and the button books the free call directly." from="Rejuvenation Health (“Handpicked experts” cards) and Mave (advisors carousel)" />
          <div className="section-head">
            <div><h2 className="mk-h h2">Meet the people you’d be talking to.</h2><p className="lead-sm">{coaches.length} coaches, all offering a free first call.</p></div>
            <Link className="mk-btn secondary" href="/coaches">Compare all coaches</Link>
          </div>
          <Carousel label="Coaches" className="wide sx4-a">
            {coaches.map((c) => (
              <article key={c.slug} className="sx4-a-card">
                <Link href={`/coaches/${c.slug}`} className="ph" tabIndex={-1} aria-hidden="true"><Portrait coach={c} /></Link>
                <span className="area">{c.headline}</span>
                <h3><Link href={`/coaches/${c.slug}`}>{c.name}</Link></h3>
                <p>For {lower(c.who)}</p>
                <p className="mk-next"><Icon name="calendar" /> Next free call: {c.nextFree}</p>
                <Link className="mk-btn" href={`/coaches/${c.slug}#book`}>Book a free call<span className="sr-only"> with {c.name}</span></Link>
              </article>
            ))}
          </Carousel>
        </div>
      </section>

      <section className="section sx-variant sky sx4-b">
        <div className="wrap">
          <Tag n="4.2" idea="A slow, endless strip of faces under a short promise. It shows how many real people stand behind Mumkin at a glance; it pauses on hover and stands still for people who turn off motion." from="Function Health (looping strip of doctor portraits)" />
          <h2 className="mk-h display">{coaches.length} coaches. One of them gets it.</h2>
          <div className="btn-row center">
            <Link className="mk-btn" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>
            <Link className="mk-btn secondary" href="/coaches">Browse all coaches</Link>
          </div>
        </div>
        <div className="sx4-b-strip">
          {[0, 1].map((copy) => (
            <ul key={copy} className="sx4-b-row" aria-hidden={copy === 1 || undefined}>
              {coaches.map((c) => (
                <li key={c.slug}><Link href={`/coaches/${c.slug}`} tabIndex={copy ? -1 : undefined}>
                  <Portrait coach={c} />
                  <span><b>{c.name}</b><small>{c.headline}</small></span>
                </Link></li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <section className="section sx-variant">
        <div className="wrap">
          <Tag n="4.3" idea="An index, read like a list of people rather than products: who each coach is for, in their words, with their next free time. Good for scanning on a phone, and it already shows every coach." from="Fine Acts (numbered editorial list)" />
          <div className="section-head">
            <div><h2 className="mk-h h2">Who will I talk to?</h2><p className="lead-sm">Read who each coach works with. If one sounds like you, book the free call.</p></div>
            <Link className="arrow-link" href="/match">Not sure? Get 3 suggestions <Icon name="arrow" className="mk-flip" /></Link>
          </div>
          <ol className="sx4-c">
            {coaches.map((c) => (
              <li key={c.slug}>
                <Portrait coach={c} className="av" />
                <div className="who"><h3><Link href={`/coaches/${c.slug}`}>{c.name}</Link></h3><span>{c.headline}{c.city ? ` · ${c.city}` : ''}</span></div>
                <p>For {lower(c.who)}</p>
                <div className="act"><span className="mk-next"><Icon name="calendar" /> {c.nextFree}</span><Link className="arrow-link" href={`/coaches/${c.slug}#book`}>Book a free call<span className="sr-only"> with {c.name}</span> <Icon name="arrow" className="mk-flip" /></Link></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Group>
  );
}
