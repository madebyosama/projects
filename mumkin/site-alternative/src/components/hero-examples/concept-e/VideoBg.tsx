'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import { claim, loadApi, type YTPlayer } from '@/components/Video';

// Muted, looping clip of real Mumkin footage behind the hero. Desktop only, never with reduced motion or data saver;
// everyone else sees the poster. A pause button stops the motion (WCAG 2.2.2).
export default function VideoBg({ id, start, end, poster }: { id: string; start: number; end: number; poster: string }) {
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const [on, setOn] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const ok = matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)').matches && !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!ok) return;
    let gone = false;
    let tick: ReturnType<typeof setInterval>;
    let firstPlay = 0; // YouTube's start-up overlay lingers longer the first time than after a loop
    loadApi().then((YT) => {
      if (gone || !host.current) return;
      const el = document.createElement('div');
      host.current.append(el);
      player.current = new YT.Player(el, {
        host: 'https://www.youtube-nocookie.com', videoId: id,
        // no autoplay and no `end`: one play call (a second one makes YouTube flash its icon), and we loop ourselves so its end screen never shows
        playerVars: { mute: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, iv_load_policy: 3, playsinline: 1, start },
        events: {
          onReady: (e: { target: YTPlayer }) => { e.target.mute(); e.target.playVideo(); },
          onStateChange: (e: { data: number; target: YTPlayer }) => {
            if (e.data === 1) { claim(e.target); setPaused(false); firstPlay ||= Date.now(); }
            else if (e.data === 2) setPaused(true);
            else if (e.data === 0) { e.target.seekTo(start, true); e.target.playVideo(); }
          },
        },
      });
      tick = setInterval(() => {
        const p = player.current; if (!p?.getCurrentTime) return;
        const t = p.getCurrentTime();
        // the poster (a frame from this clip, framed like the video) covers each jump back and YouTube's play icon after it
        if (t >= end - .5) { setOn(false); if (t >= end) p.seekTo(start, true); }
        else if (t > start + 2.2 && firstPlay && Date.now() - firstPlay > 5000) setOn(true);
      }, 200);
    });
    return () => { gone = true; clearInterval(tick); player.current?.destroy(); };
  }, [id, start, end]);

  return (
    <div className="hc-e-media" aria-hidden={!on}>
      <img className="hc-e-poster" src={poster} alt="" fetchPriority="high" data-on={on} />
      <div className="hc-e-yt" ref={host} />
      {on && (
        <button type="button" className="hc-e-toggle" onClick={() => (paused ? player.current?.playVideo() : player.current?.pauseVideo())} aria-label={paused ? 'Play background video' : 'Pause background video'}>
          <Icon name={paused ? 'play' : 'pause'} className="solid" />
        </button>
      )}
    </div>
  );
}
