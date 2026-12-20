import Link from 'next/link';
import { books } from '@/content/library';
import Icon from '@/components/Icon';
import { Cover } from '@/components/blocks';
// Hero concepts A–D are saved in components/hero-examples and hidden; uncomment this import and <HeroExamples /> below to show them again.
// import HeroExamples from '@/components/hero-examples';
import VideoBg from '@/components/hero-examples/concept-e/VideoBg';
import '@/components/hero-examples/concept-e/concept-e.css';


export default function Home() {
  return (
    <>
      {/* <HeroExamples /> */}
      {/* Centred video hero (Akaneya style). The earlier left-aligned version is ConceptE, kept in /archive. */}
      <section className="hc-e" aria-labelledby="hc-e-title">
        <VideoBg src="/videos/hero-nayyer.mp4" poster="/images/mumkin/hero-nayyer.webp" />
        <div className="hc-e-shade" />
        <div className="wrap hc-e-inner hc-e-centre">
          <h1 id="hc-e-title" className="hc-e-title">Grow people<br /> who grow <em>you</em>.</h1>
          <p className="hc-e-lead">For leaders and their teams, worldwide.</p>
          <nav className="quiet-links" aria-label="Start here">
            <Link className="quiet-link" href="/for-business#consultation">Talk to us</Link>
            <Link className="quiet-link" href="/workshops">Workshops</Link>
            <Link className="quiet-link" href="/books">Books</Link>
          </nav>
        </div>
      </section>

      <section className="section">
        <div className="wrap h-books">
          <div>
            <h2 className="mk-h h2 h-title">We write down what we learn.</h2>
            <p className="lead">Real coaching stories, from real sessions.</p>
            <Link className="arrow-link" href="/books">All books <Icon name="arrow" className="mk-flip" /></Link>
          </div>
          <div className="h-shelf">{books.map((b) => <Link key={b.slug} href={`/books/${b.slug}`}><Cover b={b} /></Link>)}</div>
        </div>
      </section>
    </>
  );
}
