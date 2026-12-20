import Link from 'next/link';
import Icon from '@/components/Icon';
import VideoBg from './VideoBg';
import './concept-e.css';

// E: full-bleed hero over real Mumkin workshop footage. "Mumkin" is Urdu for "possible".
// Founded 2017 (LinkedIn).

export default function ConceptE() {
  return (
    <section className="hc-e" aria-labelledby="hc-e-title">
      <VideoBg src="/videos/hero-nayyer.mp4" poster="/images/mumkin/hero-nayyer.webp" />
      <div className="hc-e-shade" />
      <div className="wrap hc-e-inner">
        <h1 id="hc-e-title" className="hc-e-title">Your leaders, coached by people who have <em>led</em>.</h1>
        <p className="hc-e-lead">For leaders and their teams, worldwide.</p>
        <div className="hc-e-cta">
          <Link className="mk-btn hc-e-primary" href="/for-business#consultation">Bring Mumkin to your team <Icon name="arrow" className="mk-flip" /></Link>
        </div>
        <p className="hc-e-note">Start with a 20-minute conversation.</p>
      </div>
    </section>
  );
}
