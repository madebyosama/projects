import Link from 'next/link';
import VideoBg from './VideoBg';
import './concept-e.css';

// E: full-bleed hero over real Mumkin workshop footage. "Mumkin" is Urdu for "possible".
// Founded 2017 (LinkedIn).

export default function ConceptE() {
  return (
    <section className="hc-e" aria-labelledby="hc-e-title">
      <VideoBg src="/videos/hero-nayyer.mp4" poster="/images/mumkin/hero-nayyer.webp" />
      <div className="hc-e-shade" />
      <div className="wrap hc-e-inner hc-e-centre">
        <h1 id="hc-e-title" className="hc-e-title">Your leaders, coached by people who have <em>led</em>.</h1>
        <p className="hc-e-lead">For leaders and their teams, worldwide.</p>
        <nav className="quiet-links" aria-label="Start here">
          <Link className="quiet-link" href="/for-business#consultation">Talk to us</Link>
          <a className="quiet-link" href="#coaches">The coaches</a>
          <Link className="quiet-link" href="/workshops">Workshops</Link>
        </nav>
      </div>
    </section>
  );
}
