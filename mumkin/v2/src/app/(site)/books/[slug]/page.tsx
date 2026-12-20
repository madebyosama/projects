import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import { Cover, Crumbs } from '@/components/blocks';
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
  const more = books.filter((x) => x.slug !== b.slug && x.authorSlug === b.authorSlug);

  const urdu = b.language === 'Urdu';

  return (
    <>
      <section className="section">
        <div className="wrap">
          <Crumbs items={[['Home', '/'], ['Books', '/books'], [b.title]]} />
          <div className="product mt-8">
            <div className="stage"><Cover b={b} /></div>
            <div>
              <h1 className="mk-h display">{b.title}</h1>
              <p className="by">by <Link href={`/coaches/${author.slug}`}>{b.author}</Link></p>
              <p className="tagline" lang={urdu ? 'ur' : undefined} dir={urdu ? 'rtl' : undefined}>{b.tagline}</p>
              {b.taglineEn && <p className="tagline-en">{b.taglineEn}</p>}
              <p className="lead">{b.summary}</p>
              <p className="book-meta">{[b.language, b.pages && `${b.pages} pages`, b.editions.join(' and ')].filter(Boolean).join(' · ')}</p>
              <a className="arrow-link" href={b.buyUrl} target="_blank" rel="noopener noreferrer">Available at {b.shop} <Icon name="external" /><span className="sr-only"> (opens in a new tab)</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="section sky" aria-labelledby="author-h">
        <div className="wrap author-grid">
          <Link href={`/coaches/${author.slug}`} className="author-photo" tabIndex={-1} aria-hidden="true"><img src={author.photo} alt="" /></Link>
          <div>
            <h2 id="author-h" className="mk-h h2">{author.name}</h2>
            <p className="lead">{author.bio.split('. ').slice(0, 2).join('. ').replace(/\.?$/, '.')}</p>
            {more.length > 0 && <p className="mk-muted">Also by {author.name.split(' ')[0]}: {more.map((x, i) => <span key={x.slug}>{i ? ', ' : ''}<Link href={`/books/${x.slug}`}>{x.title}</Link></span>)}</p>}
            <Link className="arrow-link" href={`/coaches/${author.slug}`}>About {author.name.split(' ')[0]} <Icon name="arrow" className="mk-flip" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
