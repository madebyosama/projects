'use client';
import { useState } from 'react';

// From research/Loved: pick a moment, its photo shows beside the list. Photos: Unsplash (Unsplash licence), self-hosted.
const moments = [
  ['You stepped into a bigger role.', 'The job that got you here is not the job you have now. A coach helps you let go of the old one faster.', 'turn-bigger-role'],
  ['Your top team is not pulling together.', 'Smart people, different directions. We work with the whole team on how it talks and decides.', 'turn-top-team'],
  ['You have a hard change to lead.', 'A merger, a new strategy, a restructure. You get a private place to think before you stand in front of everyone.', 'turn-hard-change'],
  ['You need to grow your successor.', 'The best leaders build people who can take their seat. Coaching gets your next leaders ready sooner.', 'turn-successor'],
  ['Nobody tells you the truth anymore.', 'The higher you go, the more people edit what they say to you. Your coach does not report to you.', 'turn-truth'],
];

export default function TurningPoints({ title }: { title: string }) {
  const [on, setOn] = useState(0);
  return (
    <section className="turn" aria-labelledby="turn-h">
      <div className="turn-left">
      <h2 id="turn-h" className="mk-h display">{title}</h2>
      <ul className="turn-list">
        {moments.map(([h, p], i) => (
          <li key={h} className={i === on ? 'on' : undefined}>
            <button type="button" aria-expanded={i === on} aria-controls={`turn-${i}`} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)}>
              <h3>{h}</h3>
              <svg className="turn-plus" viewBox="0 0 22 22" aria-hidden="true"><path d="M11 3v16M3 11h16" stroke="currentColor" strokeWidth="2" /></svg>
            </button>
            <p id={`turn-${i}`}>{p}</p>
          </li>
        ))}
      </ul>
      </div>
      <figure className="turn-pic" aria-hidden="true">
        {moments.map(([h, , img], i) => <img key={h} src={`/images/org/${img}.webp`} alt="" loading="lazy" className={i === on ? 'on' : undefined} />)}
      </figure>
    </section>
  );
}
