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

  return (
    <>
      <section className="section">
        <div className="wrap">
          <Crumbs items={[['Home', '/'], ['Books', '/books'], [b.title]]} />
          <div className="detail-grid mt-8">
            <Cover b={b} />
            <div>
              <span className="mk-eyebrow">{b.language} · by {b.author}</span>
              <h1 className="mk-h display" style={{ marginBlockStart: 12 }}>{b.title}</h1>
              <p className="lead">{b.summary}</p>
              <div className="btn-row">
                <a className="mk-btn" href={b.buyUrl}>Buy at {b.shop} <Icon name="external" /></a>
                <Link className="mk-btn secondary" href={b.next.href}>{b.next.label}</Link>
              </div>
              <p className="mk-cap" style={{ marginBlockStart: 12 }}>Sold by {b.shop}, which sets the price and delivery.</p>

              <Link href={`/coaches/${author.slug}`} className="card mt-12" style={{ display: 'flex', gap: 16, alignItems: 'center', textDecoration: 'none', maxInlineSize: 560 }}>
                <img src={author.photo} alt="" style={{ inlineSize: 72, blockSize: 72, borderRadius: '50%', objectFit: 'cover', flex: 'none' }} />
                <span><span className="mk-cap" style={{ display: 'block' }}>About the author</span><b style={{ color: 'var(--heading)', font: 'var(--text-h4)' }}>{author.name}</b><span className="mk-muted" style={{ display: 'block', fontSize: 14 }}>{author.headline}. Book a free first conversation.</span></span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      {more.length > 0 && (
        <section className="section sky">
          <div className="wrap">
            <h2 className="mk-h h2" style={{ marginBlockEnd: 32 }}>More by {author.name}</h2>
            <div className="book-grid">
              {more.map((x) => (
                <Link key={x.slug} href={`/books/${x.slug}`} className="mk-bookcard"><Cover b={x} /><div><span className="lang">{x.language}</span><h4>{x.title}</h4></div></Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
