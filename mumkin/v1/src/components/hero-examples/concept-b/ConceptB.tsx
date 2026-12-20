import Link from 'next/link';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { coaches } from '@/content/coaches';
import Icon from '@/components/Icon';
import Tag from '../Tag';
import './concept-b.css';

// B: lead with real people; three coaches, different on every load.
const pickThree = () => coaches.filter((c) => c.photo).map((c) => ({ c, r: Math.random() })).sort((a, b) => a.r - b.r).slice(0, 3).map((x) => x.c);
async function TrioFaces() {
  await connection();
  const trio = pickThree();
  return (
    <div className="hc-b-faces">
      {trio.map((c) => (
        <Link key={c.slug} href={`/coaches/${c.slug}`} className="hc-b-face">
          <img src={c.photo} alt="" />
          <span><b>{c.name}</b><small>{c.headline}</small></span>
        </Link>
      ))}
    </div>
  );
}
export default function ConceptB() {
  return (
    <section className="hc hc-b" aria-labelledby="hc-b-title">
      <div className="wrap hc-b-grid">
        <div>
          <Tag name="B" idea="Lead with the people: three real coaches, a different three on each visit." />
          <h2 id="hc-b-title" className="hc-title">Talk it through with someone who’s <em>been there.</em></h2>
          <p className="lead">{coaches.length} coaches for leaders, professionals, parents and teams. Online or in person, in Pakistan and Saudi time.</p>
          <div className="btn-row" style={{ marginBlockStart: 0 }}>
            <Link className="mk-btn" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>
            <Link className="mk-btn secondary" href="/coaches">Meet all {coaches.length} coaches</Link>
          </div>
        </div>
        <Suspense fallback={<div className="hc-b-faces" aria-hidden="true" />}><TrioFaces /></Suspense>
      </div>
    </section>
  );
}
