import Video from './Video';
import Carousel from './Carousel';
import { site } from '@/content/site';
import { takeTurns } from '@/lib/turns';

type Short = (typeof site.shorts)[number];
export const shortsFor = (f: (s: Short) => boolean, max = 6) => takeTurns(site.shorts.filter(f), (s) => s.coaches[0] ?? '').slice(0, max);

// A row of YouTube Shorts with Mumkin controls: fixed-width cards, with arrows when they don't all fit.
export default function Shorts({ list }: { list: Short[] }) {
  return (
    <Carousel label="Short videos" className="shorts">
      {list.map((s) => <Video key={s.id} id={s.id} title={s.title} vertical />)}
    </Carousel>
  );
}
