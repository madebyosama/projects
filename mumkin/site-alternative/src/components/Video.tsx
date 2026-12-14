'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Icon from './Icon';

// YouTube video with Mumkin's own controls. Nothing loads from YouTube until someone presses play.
// Only one video plays at a time, and the poster covers YouTube's pause and end screens.

export type YTPlayer = {
  playVideo(): void; pauseVideo(): void; seekTo(s: number, allow: boolean): void; mute(): void; unMute(): void;
  getCurrentTime(): number; getDuration(): number; destroy(): void;
};
type YTApi = { Player: new (el: HTMLElement, opts: object) => YTPlayer };
type W = Window & { YT?: YTApi; onYouTubeIframeAPIReady?: () => void };

let api: Promise<YTApi> | null = null;
export const loadApi = () =>
  (api ??= new Promise((resolve) => {
    const w = window as W;
    if (w.YT?.Player) return resolve(w.YT);
    const prev = w.onYouTubeIframeAPIReady;
    w.onYouTubeIframeAPIReady = () => { prev?.(); resolve(w.YT!); };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    document.head.append(s);
  }));

// Hover, focus or touch on a video: open the connections and fetch the player script before the click.
let warmed = false;
export function warmUp() {
  if (warmed) return;
  warmed = true;
  for (const href of ['https://www.youtube-nocookie.com', 'https://www.youtube.com', 'https://www.google.com', 'https://i.ytimg.com']) {
    const l = document.createElement('link'); l.rel = 'preconnect'; l.href = href; l.crossOrigin = ''; document.head.append(l);
  }
  loadApi();
}

let current: YTPlayer | null = null; // the one video allowed to play
// Call when a player starts: pauses whichever one was playing before.
export const claim = (p: YTPlayer) => { if (current && current !== p) current.pauseVideo(); current = p; };

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export default function Video({ id, title, length, by, vertical }: { id: string; title: string; length?: string; by?: string; vertical?: boolean }) {
  const [phase, setPhase] = useState<'idle' | 'loading' | 'playing' | 'paused' | 'ended'>('idle');
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [muted, setMuted] = useState(false);
  const [warm, setWarm] = useState(false); // YouTube flashes its own icon as playback starts; keep the poster up until it's gone
  const host = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);

  useEffect(() => () => { if (current === player.current) current = null; player.current?.destroy(); }, []);
  useEffect(() => {
    if (phase !== 'playing') return;
    const t = setInterval(() => { const p = player.current; if (p) { const s = p.getCurrentTime(); setTime(s); setDur(p.getDuration()); if (s > .5) setWarm(true); } }, 100);
    return () => clearInterval(t);
  }, [phase]);

  // Build the player hidden under the poster as soon as someone shows intent (hover, focus, touch), so the click only has to press play.
  const ready = useRef<Promise<YTPlayer> | null>(null);
  const prepare = () =>
    (ready.current ??= (warmUp(), loadApi()).then((YT) => new Promise<YTPlayer>((resolve) => {
      const el = document.createElement('div');
      host.current!.append(el);
      player.current = new YT.Player(el, {
        host: 'https://www.youtube-nocookie.com', videoId: id,
        playerVars: { controls: 0, disablekb: 1, fs: 0, rel: 0, iv_load_policy: 3, playsinline: 1, modestbranding: 1 },
        events: {
          onReady: (e: { target: YTPlayer }) => resolve(e.target),
          onStateChange: (e: { data: number; target: YTPlayer }) => {
            if (e.data === 1) { claim(e.target); setPhase('playing'); }
            else if (e.data === 2) setPhase('paused');
            else if (e.data === 0) { setPhase('ended'); setTime(0); }
          },
        },
      });
    })));
  const play = async () => {
    setPhase((p) => (p === 'idle' ? 'loading' : p));
    (await prepare()).playVideo();
  };
  const toggle = () => (phase === 'playing' ? player.current?.pauseVideo() : play());
  const seek = (s: number) => { player.current?.seekTo(s, true); setTime(s); };
  const mute = () => { if (muted) player.current?.unMute(); else player.current?.mute(); setMuted(!muted); };
  const full = () => (document.fullscreenElement ? document.exitFullscreen() : box.current?.requestFullscreen());
  const started = phase !== 'idle';

  return (
    <figure className={`video${vertical ? ' vertical' : ''}`}>
      <div className="frame" ref={box} data-phase={phase}>
        <div className="yt" ref={host} aria-hidden="true" />
        {(phase !== 'playing' || !warm) && <Image className="poster" src={`https://i.ytimg.com/vi/${id}/${vertical ? 'oardefault' : 'hqdefault'}.jpg`} alt="" fill quality={70}
          sizes={vertical ? '(max-width: 600px) 45vw, 220px' : '(max-width: 860px) 100vw, 560px'} />}
        <button type="button" className="hit" onClick={toggle} onPointerEnter={prepare} onFocus={prepare} onTouchStart={prepare} aria-label={`${phase === 'playing' ? 'Pause' : 'Play'} video: ${title}${length ? ` (${length})` : ''}`}>
          {(phase !== 'playing' || !warm) && <span className="play">{phase === 'loading' || (phase === 'playing' && !warm) ? <span className="spin" /> : <Icon name="play" />}</span>}
        </button>
        {!started && length && <span className="len">{length}</span>}
        {started && phase !== 'loading' && (
          <div className="bar">
            <button type="button" onClick={toggle} aria-label={phase === 'playing' ? 'Pause' : 'Play'}><Icon name={phase === 'playing' ? 'pause' : 'play'} className="solid" /></button>
            <input type="range" min={0} max={dur || 1} step={1} value={time} onChange={(e) => seek(Number(e.target.value))} aria-label="Seek" aria-valuetext={`${clock(time)} of ${clock(dur)}`}
              style={{ '--p': `${dur ? (time / dur) * 100 : 0}%` } as React.CSSProperties} />
            <span className="time">{clock(time)}{vertical ? '' : ` / ${clock(dur)}`}</span>
            <button type="button" onClick={mute} aria-label={muted ? 'Unmute' : 'Mute'}><Icon name={muted ? 'muted' : 'sound'} /></button>
            {!vertical && <button type="button" onClick={full} aria-label="Full screen"><Icon name="expand" /></button>}
            <img className="mark" src="/images/mumkin-logo-white.png" alt="" />
          </div>
        )}
      </div>
      {(title || by) && <figcaption><b>{title}</b>{by && <span>{by}</span>}</figcaption>}
    </figure>
  );
}
