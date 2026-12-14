import Link from 'next/link';
import Icon from '@/components/Icon';
import Video from '@/components/Video';
import Shorts, { shortsFor } from '@/components/Shorts';
import { getCoach, coachesIn } from '@/content/coaches';
import { areas, type AreaSlug } from '@/content/areas';
import { site } from '@/content/site';
import { Group, Tag } from '../Tag';
import './watch.css';

const youtube = site.social.find((s) => s.label === 'YouTube')?.href;
const by = (slugs: string[]) => slugs.map((s) => getCoach(s)?.name).filter(Boolean).join(' and ');
const topics: AreaSlug[] = ['parenting', 'leadership', 'mindset'];

// Section 5: videos and Shorts.
export default function Watch() {
  return (
    <Group n={5} name="Videos" now="Three long videos in a row, then a row of Shorts, and a “More on YouTube” button."
      why="Lets people hear a coach think before they ever book. A minute of a real voice builds more trust than any line of copy, and it’s free help for people who aren’t ready to book yet.">

      <section className="section sx-variant sky">
        <div className="wrap sx5-a">
          <div>
            <Tag n="5.1" idea="Shorts first, beside one clear promise. A one-minute video is the easiest yes on the page, and the copy ties watching back to booking." from="Function Health (“Real people. Real results.” 9:16 story cards)" />
            <h2 className="mk-h h2">A minute with a coach.</h2>
            <p className="lead-sm">Short answers to real questions about work, parenting and confidence. If one speaks to you, the coach behind it offers a free first call.</p>
            <div className="btn-row">
              <Link className="mk-btn" href="/coaches">Meet the coaches <Icon name="arrow" className="mk-flip" /></Link>
              <a className="arrow-link" href={youtube} target="_blank" rel="noopener noreferrer">Subscribe on YouTube<span className="sr-only"> (opens in a new tab)</span></a>
            </div>
          </div>
          <Shorts list={shortsFor((s) => s.coaches.length > 0, 8)} />
        </div>
      </section>

      <section className="section sx-variant">
        <div className="wrap">
          <Tag n="5.2" idea="One video to start with, shown big, and the rest as a short playlist with lengths. A clear first pick beats three equal choices, and the five-minute one costs nothing to try." from="Mave (video cards with duration and a “More stories” link)" />
          <div className="section-head">
            <div><h2 className="mk-h h2">Start with five minutes.</h2><p className="lead-sm">Free talks and workshops from Mumkin coaches.</p></div>
            <a className="mk-btn secondary" href={youtube} target="_blank" rel="noopener noreferrer">All videos on YouTube<span className="sr-only"> (opens in a new tab)</span></a>
          </div>
          <div className="sx5-b">
            <Video {...site.videos[0]} by={by(site.videos[0].coaches)} />
            <div className="sx5-b-list">
              {site.videos.slice(1, 4).map((v) => <Video key={v.id} {...v} by={by(v.coaches)} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="section sx-variant sky">
        <div className="wrap">
          <Tag n="5.3" idea="Videos sorted by what’s on your mind, each topic ending in the coaches who work on it. Watching becomes the first step towards the right coach, not a detour to YouTube." from="Mave (FAQ split into topic tabs, answered by video)" />
          <h2 className="mk-h h2">Watch what matters to you.</h2>
          <div className="faq sx5-c">
            {topics.map((t, i) => {
              const a = areas.find((x) => x.slug === t)!;
              return (
                <details key={t} open={i === 0}>
                  <summary><span className="sx5-c-sum"><Icon name={a.icon} /> {a.name}</span><Icon name="plus" /></summary>
                  <div className="sx5-c-body">
                    <Shorts list={shortsFor((s) => s.areas.includes(t))} />
                    <Link className="arrow-link" href={`/coaching/${t}`}>See {coachesIn(t).length} coaches for {a.short.toLowerCase()} <Icon name="arrow" className="mk-flip" /></Link>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>
    </Group>
  );
}
