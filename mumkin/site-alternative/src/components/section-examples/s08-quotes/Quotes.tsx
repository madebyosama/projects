import Link from 'next/link';
import Icon from '@/components/Icon';
import Video from '@/components/Video';
import { getCoach } from '@/content/coaches';
import { quotes } from '@/content/library';
import { site } from '@/content/site';
import { Group, Tag } from '../Tag';
import './quotes.css';

// Section 8: client words. There is one published client quote; nothing here adds to it.
export default function Quotes() {
  const q = quotes[0];
  const qc = q.coaches.map((s) => getCoach(s)!);
  const talk = site.videos.find((v) => v.coaches.includes('nayyer-abdul-rab') && v.length === '5 min')!;
  return (
    <Group n={8} name="Client words" now="One client quote in a card, beside a dashed box saying more stories are coming."
      why="Proof from someone like the reader that coaching here helps. With one real quote, the section should make that quote count and point to the coaches it names, never pad it out.">

      <section className="section sx-variant">
        <div className="wrap">
          <Tag n="8.1" idea="One quote, set large, with the faces of the two coaches it names. The client’s words lead straight to booking those coaches, so the proof becomes a next step." from="Roveia (“Hear from founders we’ve scaled”: quote mark, quote, name and role)" />
          <figure className="sx8-a">
            <blockquote>{q.text}</blockquote>
            <figcaption><b>{q.name}</b> · {q.role}</figcaption>
          </figure>
          <div className="sx8-a-coaches">
            {qc.map((c) => (
              <Link key={c.slug} href={`/coaches/${c.slug}`} className="sx8-a-coach">
                <img src={c.photo} alt="" loading="lazy" />
                <span><b>{c.name}</b><small>{c.headline}</small><span className="arrow-link">Book a free call <Icon name="arrow" className="mk-flip" /></span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section sx-variant sky">
        <div className="wrap sx8-b">
          <div>
            <Tag n="8.2" idea="The quote beside a short talk by the coach it praises. Five minutes of watching him teach shows what “very professional” means better than more words could." from="Mave Health (video testimonial cards with quote and name)" />
            <span className="mk-eyebrow">A client said</span>
            <blockquote className="sx8-b-q">“{q.text}”</blockquote>
            <p className="mk-muted">{q.name}, {q.role.toLowerCase()}</p>
            <div className="btn-row"><Link className="mk-btn" href={`/coaches/${qc[0].slug}#book`}>Book a free call with {qc[0].name.split(' ')[0]} <Icon name="arrow" className="mk-flip" /></Link></div>
          </div>
          <Video id={talk.id} title={talk.title} length={talk.length} by={qc[0].name} />
        </div>
      </section>

      <section className="section sx-variant">
        <div className="wrap sx8-c">
          <Tag n="8.3" idea="Honest about being early: one real quote, and an open invitation for past clients to share theirs. Turns the empty space into a reason to trust, and starts collecting the stories the site needs." from="Nervana (“Hear it from others”) reworked as an invitation" />
          <h2 className="mk-h h2">Every story here is real.</h2>
          <figure className="sx8-c-q">
            <blockquote>“{q.text}”</blockquote>
            <figcaption>{q.name}, coached by Nayyer and Umair</figcaption>
          </figure>
          <div className="sx8-c-ask">
            <p><b>Coached with Mumkin?</b> Your words could help someone take their first step.</p>
            <Link className="mk-btn secondary" href="/contact">Share your story</Link>
            <Link className="arrow-link" href="/stories">Read client stories <Icon name="arrow" className="mk-flip" /></Link>
          </div>
        </div>
      </section>
    </Group>
  );
}
