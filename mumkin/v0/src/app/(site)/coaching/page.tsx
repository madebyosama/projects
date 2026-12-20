import { cms } from '@/lib/cms';
import type { Metadata } from 'next';
import { areas } from '@/content/areas';

import { AreaTile, ClosingBand, NotSure, PageHero } from '@/components/blocks';

export const metadata: Metadata = {
  title: 'Coaching Areas | Leadership, Career, Life & Parenting',
  description: 'Explore ten kinds of coaching, from executive leadership to motherhood and emotional wellbeing, and meet the Mumkin coaches who work on each.',
};

export default async function CoachingHub() {
  const { coachesIn } = await cms();
  return (
    <>
      <PageHero eyebrow="Coaching areas" title="What would you like to work on?"
        text="Every coaching journey starts with something real: a decision, a change, a feeling you want to shift. Choose the area closest to yours." />
      <section className="section">
        <div className="wrap">
          <div className="area-grid">{areas.map((a) => <AreaTile key={a.slug} area={a} count={coachesIn(a.slug).length} />)}</div>
          <div className="mt-12"><NotSure /></div>
        </div>
      </section>
      <ClosingBand />
    </>
  );
}
