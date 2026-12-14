import type { Metadata } from 'next';
import SectionExamples, { toc } from '@/components/section-examples';

export const metadata: Metadata = { title: 'Home page section examples', robots: { index: false, follow: false } };

// Review page: three numbered examples for each home page section. Not linked from the site.
export default function Sections() {
  return (
    <>
      <section className="page-hero sky">
        <div className="wrap">
          <span className="mk-eyebrow">For review</span>
          <h1 className="mk-h display">Home page, section by section</h1>
          <p className="lead">Each section has three numbered examples, with why the section exists and the award-winning site the pattern came from. Pick one number per section, for example 2.1, 3.3, 4.2.</p>
          <ul className="sx-toc">{toc.map(([n, name]) => <li key={n}><a href={`#s${n}`}>{n}. {name}</a></li>)}</ul>
        </div>
      </section>
      <SectionExamples />
    </>
  );
}
