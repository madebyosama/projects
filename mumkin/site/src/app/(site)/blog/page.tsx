import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import { ClosingBand, PageHero } from '@/components/blocks';
import { posts } from '@/content/services';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles on leadership, parenting, habits and personal growth from Mumkin coaches.',
};

export default function Blog() {
  return (
    <>
      <PageHero title="Blog" text="Articles on leadership, parenting, habits and personal growth from Mumkin coaches." />
      <section className="section">
        <div className="wrap">
          <ul className="post-list">
            {posts.map((p) => (
              <li key={p.url}>
                <a href={p.url} target="_blank" rel="noopener">
                  <span className="date">{p.date}</span>
                  <span className="t">{p.title}</span>
                  <Icon name="external" label="opens mumkin.co in a new tab" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mk-cap" style={{ marginBlockStart: 24 }}>Articles open on the current mumkin.co blog until they move to the new site.</p>
        </div>
      </section>
      <ClosingBand />
    </>
  );
}
