'use client';
import { useRef, useState } from 'react';
import Icon from '@/components/Icon';

// Muted, looping clip of real Mumkin footage behind the hero, served from /public: the browser starts it with the page
// and loops it with no gap (the file ends on a crossfade into its first frame). With reduced motion no <source> matches,
// so only the poster shows. The pause button keeps it WCAG 2.2.2-compliant.
// Raw HTML because React leaves `muted` out of server HTML, and an unmuted video can't autoplay before hydration.
export default function VideoBg({ src, poster }: { src: string; poster: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const toggle = () => {
    const v = box.current?.querySelector('video');
    if (!v) return;
    if (v.paused) { v.play(); setPaused(false); } else { v.pause(); setPaused(true); }
  };
  return (
    <>
      <div className="hc-e-media" aria-hidden="true" ref={box} dangerouslySetInnerHTML={{
        __html: `<video class="hc-e-video" autoplay muted loop playsinline preload="auto" disablepictureinpicture poster="${poster}"><source src="${src}" type="video/mp4" media="(prefers-reduced-motion: no-preference)"></video>`,
      }} />
      <button type="button" className="hc-e-toggle" onClick={toggle} aria-label={paused ? 'Play background video' : 'Pause background video'}>
        <Icon name={paused ? 'play' : 'pause'} className="solid" />
      </button>
    </>
  );
}
