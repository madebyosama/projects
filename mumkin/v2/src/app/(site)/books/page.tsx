import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { Cover, ClosingBand } from '@/components/blocks';
import { books } from '@/content/library';

export const metadata: Metadata = {
  title: 'Books: We write down what we learn',
  description: 'Real coaching stories and ideas from Mumkin’s coaches, in English and Urdu.',
};

export default function Books() {
  const langs = [...new Set(books.map((b) => b.language))];
  // Order on the table: left edge, behind the centre, centre, right edge.
  const pile = [books[3], books[1], books[0], books[2]].filter(Boolean);
  return (
    <>
      <section className="bk-hero2" aria-labelledby="bk-h">
        <div className="wrap bk-hero2-text">
          <h1 id="bk-h" className="mk-h display"><mark>Books</mark> from real coaching sessions.</h1>
          <ul className="bk-hero2-facts">
            <li><b>{books.length + 1}</b>books by Mumkin coaches</li> {/* + 1: the book shown as Coming soon below */}
            <li><b>{langs.length}</b>languages: {langs.join(' and ')}</li>
          </ul>
        </div>
        <div className="bk-hero2-pile" aria-hidden="true">
          {pile.map((b, i) => <Link key={b.slug} href={`/books/${b.slug}`} tabIndex={-1} className={`p${i}`}><img src={`/images/books/${b.slug}.webp`} alt="" /></Link>)}
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <h2 className="mk-h h2">All books ({books.length + 1})</h2>
          <ul className="bk-list">
            {books.map((b) => (
              <li key={b.slug}>
                <Link href={`/books/${b.slug}`} className="bk-cover" tabIndex={-1} aria-hidden="true"><Cover b={b} /></Link>
                <div>
                  <span className="bk-meta">{b.language} · {b.author}</span>
                  <h3 className="mk-h h3"><Link href={`/books/${b.slug}`}>{b.title}</Link></h3>
                  <p>{b.summary}</p>
                </div>
                <div className="bk-side">
                  <p className="bk-meta">{[b.pages && `${b.pages} pages`, b.editions.join(' and ')].filter(Boolean).join(' · ')}</p>
                  <a className="arrow-link" href={b.buyUrl} target="_blank" rel="noopener noreferrer">Available at {b.shop} <Icon name="external" /><span className="sr-only"> (opens in a new tab)</span></a>
                </div>
              </li>
            ))}
            {/* shortcut: a sixth book is on the way (per Mumkin); replace this with its books.json entry once it has a title and cover. */}
            <li className="bk-soon">
              <div className="bk-cover" aria-hidden="true"><div className="book3d"><div className="mk-cover bk-soon-cover"><span className="pages" /></div></div></div>
              <div>
                <span className="bk-meta">New book</span>
                <h3 className="mk-h h3">Coming soon</h3>
                <p>A new book from our coaches is on the way.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <ClosingBand title="Learn it in the room, too." text="Our coaches teach the ideas in these books in workshops for leaders and teams." cta={['See workshops', '/workshops']} />
    </>
  );
}
