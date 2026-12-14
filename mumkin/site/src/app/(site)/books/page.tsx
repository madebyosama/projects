import { cms } from '@/lib/cms';
import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { ClosingBand, Cover, PageHero } from '@/components/blocks';

export const metadata: Metadata = {
  title: 'Books by Mumkin Coaches',
  description: 'Read real coaching stories and ideas from Mumkin’s coaches, in English and Urdu.',
};

export default async function Books() {
  const { books } = await cms();
  return (
    <>
      <PageHero eyebrow="Books" title="Coaching you can take home." text="Books by Mumkin coaches, drawn from real coaching conversations. In English and Urdu." />
      <section className="section">
        <div className="wrap">
          <div className="book-grid">
            {books.map((b) => (
              <Link key={b.slug} href={`/books/${b.slug}`} className="mk-bookcard">
                <Cover b={b} />
                <div>
                  <span className="lang">{b.language}</span>
                  <h4>{b.title}</h4>
                  <span className="by">by {b.author}</span>
                </div>
                <span className="arrow-link">Buy at {b.shop} <Icon name="arrow" className="mk-flip" /></span>
              </Link>
            ))}
          </div>
          <p className="note"><Icon name="info" />Books are sold by their publisher. Each button takes you to the publisher’s shop, which sets the price and delivery.</p>
        </div>
      </section>
      <ClosingBand title="Ready to talk to the author?" text="Several of our books are written by Mumkin coaches. Your first conversation with them is free." />
    </>
  );
}
