import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import { Cover, Crumbs } from '@/components/blocks';
import { books, getBook } from '@/content/library';
import { getCoach } from '@/content/coaches';
import { site } from '@/content/site';
import Shorts from '@/components/Shorts';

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
  const teasers = b.teasers.map((id) => site.shorts.find((x) => x.id === id) ?? { id, title: 'Book launch, Karachi International Book Fair 2024' });

  return (
    <>
      <section className="section">
        <div className="wrap">
          <Crumbs items={[['Home', '/'], ['Books', '/books'], [b.title]]} />
          <div className="product mt-8">
            <div className="stage"><Cover b={b} /></div>
            <div>
              <span className="mk-eyebrow">{b.language} book</span>
              <h1 className="mk-h display">{b.title}</h1>
              <p className="by">by <Link href={`/coaches/${author.slug}`}>{b.author}</Link>{author.headline ? `, ${author.headline.toLowerCase()}` : ''}</p>
              <p className="tagline" lang={urdu ? 'ur' : undefined} dir={urdu ? 'rtl' : undefined}>{b.tagline}</p>
              {b.taglineEn && <p className="tagline-en">“{b.taglineEn}”</p>}

              <div className="buybox">
                <div className="price">
                  <b>{b.price || `On ${b.shop}`}</b>
                  <span>{b.price ? `Price at ${b.shop}` : 'Price and delivery set by Amazon'}</span>
                </div>
                <div className="editions" aria-label="Editions">{b.editions.map((e) => <span key={e}>{e}</span>)}</div>
                <a className="mk-btn" href={b.buyUrl} target="_blank" rel="noopener noreferrer">Buy at {b.shop} <Icon name="external" /><span className="sr-only"> (opens in a new tab)</span></a>
                <Link className="mk-btn secondary" href={`/coaches/${author.slug}#book`}>Free first call with {author.name.split(' ')[0]}</Link>
                <ul>
                  <li><Icon name="shield" />Sold and delivered by {b.shop}{b.shop === 'Gufhtugu' ? ', with cash on delivery in Pakistan' : ''}</li>
                  <li><Icon name="book" />Written by a Mumkin coach, from real coaching conversations</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section author-band" aria-labelledby="author-h">
        <div className="wrap author-grid">
          <Link href={`/coaches/${author.slug}`} className="author-photo" tabIndex={-1} aria-hidden="true"><img src={author.photo} alt="" /></Link>
          <div>
            <span className="mk-eyebrow">Meet the author</span>
            <h2 id="author-h" className="mk-h display" style={{ marginBlock: '12px 4px' }}>{author.name}</h2>
            <p className="author-role">{author.headline}{author.city ? ` · ${author.city}` : ''}</p>
            <p className="lead">{author.bio.split('. ').slice(0, 2).join('. ').replace(/\.?$/, '.')}</p>
            {author.training.length > 0 && <ul className="author-creds">{author.training.slice(0, 4).map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>}
            {more.length > 0 && <p className="mk-muted" style={{ marginBlockStart: 16 }}>Also by {author.name.split(' ')[0]}: {more.map((x, i) => <span key={x.slug}>{i ? ', ' : ''}<Link href={`/books/${x.slug}`}>{x.title}</Link></span>)}</p>}
            <div className="btn-row">
              <Link className="mk-btn" href={`/coaches/${author.slug}#book`}>Book a free call with {author.name.split(' ')[0]} <Icon name="arrow" className="mk-flip" /></Link>
              <Link className="mk-btn secondary" href={`/coaches/${author.slug}`}>View full profile</Link>
            </div>
            <p className="mk-cap" style={{ marginBlockStart: 12 }}>The first conversation is free, about 20 minutes, with no commitment.</p>
          </div>
        </div>
      </section>

      <section className="section sky">
        <div className="wrap split">
          <div>
            <h2 className="mk-h h2">Inside the book</h2>
            <p className="lead" style={{ marginBlockStart: 16 }}>{b.summary}</p>
            {b.themes.length > 0 && <ul className="tick-list" style={{ marginBlockStart: 16 }}>{b.themes.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>}
          </div>
          <div className="card">
            <h3>Details</h3>
            <table className="specs"><tbody>
              <tr><th scope="row">Author</th><td>{b.author}</td></tr>
              <tr><th scope="row">Language</th><td>{b.language}</td></tr>
              {b.pages && <tr><th scope="row">Pages</th><td>{b.pages}</td></tr>}
              <tr><th scope="row">Editions</th><td>{b.editions.join(', ')}</td></tr>
              {b.credits.map((c) => { const [k, ...v] = c.split(' by '); return v.length ? <tr key={c}><th scope="row">{k}</th><td>{v.join(' by ')}</td></tr> : <tr key={c}><th scope="row">Note</th><td>{c}</td></tr>; })}
              <tr><th scope="row">Sold by</th><td>{b.shop}</td></tr>
            </tbody></table>
          </div>
        </div>
      </section>

      {teasers.length > 0 && (
        <section className="section">
          <div className="wrap">
            <span className="mk-eyebrow">Teasers</span>
            <h2 className="mk-h h2" style={{ marginBlock: '12px 24px' }}>A taste of the ideas in {b.title}</h2>
            <div style={{ maxInlineSize: 520 }}><Shorts list={teasers.map((t) => ({ ...t, areas: [], coaches: [] }))} /></div>
          </div>
        </section>
      )}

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
