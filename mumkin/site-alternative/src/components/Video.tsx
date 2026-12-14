'use client';
import { useState } from 'react';
import Icon from './Icon';

// Shows the thumbnail only; YouTube (and its cookies) load when someone presses play.
export default function Video({ id, title, length, by }: { id: string; title: string; length: string; by: string }) {
  const [on, setOn] = useState(false);
  return (
    <figure className="video">
      <div className="frame">
        {on ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <button type="button" onClick={() => setOn(true)} aria-label={`Play video: ${title} (${length})`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="play"><Icon name="play" /></span>
            <span className="len">{length}</span>
          </button>
        )}
      </div>
      <figcaption><b>{title}</b>{by && <span>{by}</span>}</figcaption>
    </figure>
  );
}
