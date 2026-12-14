import Link from 'next/link';
import Icon from '@/components/Icon';
import { Cover } from '@/components/blocks';
import { books, courses } from '@/content/library';
import { site } from '@/content/site';
import { Group, Tag } from '../Tag';
import './learn.css';

const forLabel: Record<string, string> = { lead: 'For leaders and managers', empower: 'For you', parent: 'For parents' };

// Section 9: workshops and books.
export default function Learn() {
  const youtube = site.social.find((s) => s.label === 'YouTube')?.href;
  const jte = books[0];
  return (
    <Group n={9} name="Workshops and books" now="Two workshop cards and one book card in a row, with “All workshops” and “All books” links."
      why="Not everyone is ready to book a coach. Workshops and books are a smaller first step, and they show the coaches’ thinking before anyone spends money.">

      <section className="section sx-variant sky">
        <div className="wrap">
          <Tag n="9.1" idea="All three workshops, each labelled by who it’s for, with the real format (Saturdays, live online, certificate). Visitors find theirs by audience, not by title." from="Institute of Health (module cards with photo, overview and “Explore course”)" />
          <div className="section-head">
            <div><span className="mk-eyebrow">Live online workshops</span><h2 className="mk-h h2">Four Saturdays that change how you work, lead or parent.</h2></div>
            <Link className="arrow-link" href="/workshops">All workshops <Icon name="arrow" className="mk-flip" /></Link>
          </div>
          <div className="sx9-a">
            {courses.map((c) => (
              <Link key={c.slug} href={`/workshops/${c.slug}`} className="sx9-a-card">
                <span className="ph"><img src={c.image} alt={c.imageAlt} loading="lazy" /></span>
                <span className="kind">{forLabel[c.art]}</span>
                <b>{c.heading}</b>
                <span className="fmt">{c.format[0]}</span>
                <span className="arrow-link">See {c.title} <Icon name="arrow" className="mk-flip" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section sx-variant">
        <div className="wrap sx9-b">
          <div>
            <Tag n="9.2" idea="A real bookshelf: all five books by Mumkin coaches, in English and Urdu. Five books from the people you’d be coached by is proof the current card hides." from="Fine Acts (numbered journal list with “View all”)" />
            <span className="mk-eyebrow">Written by Mumkin coaches</span>
            <h2 className="mk-h h2">Meet the coaches on paper first.</h2>
            <ol className="sx9-b-list">
              {books.map((b) => (
                <li key={b.slug}><Link href={`/books/${b.slug}`}><b>{b.title}</b><span>{b.author} · {b.language}</span></Link></li>
              ))}
            </ol>
            <Link className="mk-btn secondary" href="/books">Browse the books</Link>
          </div>
          <div className="sx9-b-shelf" aria-hidden="true">
            {books.map((b) => <Link key={b.slug} href={`/books/${b.slug}`} tabIndex={-1}><Cover b={b} /></Link>)}
          </div>
        </div>
      </section>

      <section className="section sx-variant sky">
        <div className="wrap">
          <Tag n="9.3" idea="Three ways to keep growing, by how much time you have: a Saturday workshop, a book, or a free video. Each card names one real thing to start with." from="Rejuvenation Health (“Broader Mission” cards, one link each)" />
          <h2 className="mk-h h2">Not ready for a coach yet? Start here.</h2>
          <div className="sx9-c">
            <Link href={`/workshops/${courses[1].slug}`} className="sx9-c-card">
              <span className="ic"><Icon name="users" /></span><span className="kind">Learn live · 4 Saturdays</span>
              <b>{courses[1].title}</b><p>{courses[1].heading}</p>
              <span className="arrow-link">See the workshop <Icon name="arrow" className="mk-flip" /></span>
            </Link>
            <Link href={`/books/${jte.slug}`} className="sx9-c-card">
              <span className="ic"><Icon name="book" /></span><span className="kind">Read at home</span>
              <b>{jte.title}</b><p>True coaching stories of people who faced their fears, and changed.</p>
              <span className="arrow-link">See the book <Icon name="arrow" className="mk-flip" /></span>
            </Link>
            <a href={youtube} target="_blank" rel="noopener noreferrer" className="sx9-c-card">
              <span className="ic"><Icon name="youtube" /></span><span className="kind">Watch free</span>
              <b>Mumkin on YouTube</b><p>Short talks and full workshops from our coaches.</p>
              <span className="arrow-link">Open YouTube <Icon name="external" /><span className="sr-only"> (opens in a new tab)</span></span>
            </a>
          </div>
        </div>
      </section>
    </Group>
  );
}
