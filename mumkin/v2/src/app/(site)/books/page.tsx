import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { Cover } from '@/components/blocks';
import { books } from '@/content/library';

export const metadata: Metadata = {
  title: 'Books: We write down what we learn',
  description: 'Real coaching stories and ideas from Mumkin’s coaches, in English and Urdu.',
};

export default function Books() {
  const [top] = books;
  const behind = books.filter((b) => b.slug !== top.slug && b.language === 'English').slice(0, 2);
  return (
    <>
      <section className="stage-hero" data-theme="navy">
        <div className="wrap stage-grid">
          <div>
            <h1 className="mk-h display">{top.title}</h1>
            <p className="lead">{top.summary}</p>
            <Link className="arrow-link" href={`/books/${top.slug}`}>Read more <Icon name="arrow" className="mk-flip" /></Link>
            {top.credits.length > 0 && <ul className="bk-facts">{top.credits.map((c) => <li key={c}>{c}</li>)}</ul>}
          </div>
          <div className="bk-hero-cover bk-fan" aria-hidden="true">{[...behind, top].map((b) => <Link key={b.slug} href={`/books/${b.slug}`} tabIndex={-1}><Cover b={b} /></Link>)}</div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <h2 className="mk-h h2">All books ({books.length})</h2>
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
          </ul>
        </div>
      </section>
    </>
  );
}
