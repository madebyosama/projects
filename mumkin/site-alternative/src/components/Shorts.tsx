import Video from './Video';
import { site } from '@/content/site';

type Short = (typeof site.shorts)[number];
export const shortsFor = (f: (s: Short) => boolean, max = 6) => site.shorts.filter(f).slice(0, max);

// A row of YouTube Shorts with Mumkin controls; scrolls sideways on small screens.
export default function Shorts({ list }: { list: Short[] }) {
  return (
    <div className="shorts-row">
      {list.map((s) => <Video key={s.id} id={s.id} title={s.title} vertical />)}
    </div>
  );
}
