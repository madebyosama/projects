import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import { Crumbs } from '@/components/blocks';
import BookOpen from '@/components/BookOpen';
import BookRating from '@/components/BookRating';
import { books, getBook } from '@/content/library';
import { getCoach } from '@/content/coaches';

export const instant = false; // all slugs prerendered below
export const generateStaticParams = () => books.map((b) => ({ slug: b.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBook((await params).slug);
  return b ? { title: `${b.title} by ${b.author}`, description: b.summary } : {};
}

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const b = getBook((await params).slug);
  if (!b) notFound();
  const author = getCoach(b.authorSlug)!;

  const urdu = b.language === 'Urdu';

  return (
    <>
      <section className="section book-hero">
        <div className="wrap">
          <Crumbs items={[['Home', '/'], ['Books', '/books'], [b.title]]} />
          <div className="product mt-8">
            <div className="stage"><BookOpen b={b} /></div>
            <div>
              <h1 className="mk-h display">{b.title}</h1>
              <p className="by">Written by <Link href={`/coaches/${author.slug}`}>{b.author}</Link></p>
              <div className="book-side">
                <p className="tagline" lang={urdu ? 'ur' : undefined} dir={urdu ? 'rtl' : undefined}>{b.tagline}</p>
                {b.taglineEn && <p className="tagline-en">{b.taglineEn}</p>}
                <p className="lead">{b.summary}</p>
                <ul className="book-chips" aria-label="Details">
                  {[b.language, b.pages && `${b.pages} pages`, ...b.editions].filter(Boolean).map((x) => <li key={String(x)}>{x}</li>)}
                </ul>
              </div>
              <a className="mk-btn book-buy" href={b.buyUrl} target="_blank" rel="noopener noreferrer"><Icon name="book" /> Get your copy <Icon name="external" /><span className="sr-only"> (opens in a new tab)</span></a>
              <p className="book-shop">Available on <img src={`/images/stores/${b.shop === 'Amazon' ? 'amazon.svg' : 'gufhtugu.webp'}`} alt={b.shop} className={`store-logo ${b.shop.toLowerCase()}`} /></p>
              <BookRating title={b.title} shop={b.shop} url={b.buyUrl} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
