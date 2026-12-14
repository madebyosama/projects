import Video from './Video';
import Carousel from './Carousel';
import { site } from '@/content/site';

type Short = (typeof site.shorts)[number];
export const shortsFor = (f: (s: Short) => boolean, max = 6) => site.shorts.filter(f).slice(0, max);

// A row of YouTube Shorts with Mumkin controls: fixed-width cards, with arrows when they don't all fit.
export default function Shorts({ list }: { list: Short[] }) {
  return (
    <Carousel label="Short videos" className="shorts">
      {list.map((s) => <Video key={s.id} id={s.id} title={s.title} vertical />)}
    </Carousel>
  );
}
