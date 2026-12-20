import Link from 'next/link';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { coaches } from '@/content/coaches';
import Icon from '@/components/Icon';
import Tag from '../Tag';
import './concept-d.css';

// D: inspired by the pitch site's home hero: a clear promise on the left, a mosaic of real coaches on the right.
const shuffled = () => coaches.filter((c) => c.photo).map((c) => ({ c, r: Math.random() })).sort((a, b) => a.r - b.r).slice(0, 4).map((x) => x.c);

async function Mosaic() {
  await connection(); // a new order on every visit
  return (
    <div className="hc-d-mosaic">
      {shuffled().map((c, i) => (
        <Link key={c.slug} href={`/coaches/${c.slug}`} className="hc-d-person" aria-label={`Meet ${c.name}, ${c.headline.toLowerCase()}`}>
          <img src={c.photo} alt="" {...(i === 0 ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })} />
          <span className="hc-d-info"><b>{c.name}</b><small>{c.headline}</small></span>
        </Link>
      ))}
    </div>
  );
}

export default function ConceptD() {
  return (
    <section className="hc hc-d" aria-labelledby="hc-d-title">
      <div className="wrap hc-d-grid">
        <div>
          <Tag name="D" idea="From the pitch site: a clear promise next to a mosaic of real coaches." />
          <span className="mk-eyebrow">Coaching that starts with you</span>
          <h2 id="hc-d-title" className="hc-title">A clearer path to <em>what’s next.</em></h2>
          <p className="lead">The right conversation can change your perspective. Meet Mumkin’s coaches, explore new ideas, and find a way forward that fits you.</p>
          <div className="btn-row" style={{ marginBlockStart: 0 }}>
            <Link className="mk-btn" href="/coaches">Explore coaches <Icon name="arrow" className="mk-flip" /></Link>
            <Link className="mk-btn secondary" href="/match">Help me choose</Link>
          </div>
          <ul className="hc-d-extra">
            <li><Icon name="check" /> Personal and professional coaching</li>
            <li><Icon name="check" /> For individuals and teams</li>
          </ul>
        </div>
        <div className="hc-d-visual">
          <Suspense fallback={<div className="hc-d-mosaic" aria-hidden="true" />}><Mosaic /></Suspense>
          <span className="hc-d-caption">Featured Mumkin coaches</span>
        </div>
      </div>
    </section>
  );
}
