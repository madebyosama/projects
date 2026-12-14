import Link from 'next/link';
import { coaches } from '@/content/coaches';
import { books, history } from '@/content/library';
import Icon from '@/components/Icon';
import VideoBg from './VideoBg';
import './concept-e.css';

// E: full-bleed hero over real Mumkin workshop footage. "Mumkin" is Urdu for "possible".
// Facts: founded 2017 (LinkedIn), coach training from coaches.json, sessions from workshop-history.json.
const since = Math.min(...history.map((h) => Number(h.date.slice(0, 4))));

export default function ConceptE() {
  return (
    <section className="hc-e" aria-labelledby="hc-e-title">
      <VideoBg id="-KlHnfgeY0w" start={20} end={60} poster="/images/workshops/leading-by-coaching.webp" />
      <div className="hc-e-shade" />
      <div className="wrap hc-e-inner">
        <span className="hc-e-eyebrow">Coaching in Islamabad, Riyadh and online, since 2017</span>
        <h1 id="hc-e-title" className="hc-e-title">The next step you’ve been putting off is <em>mumkin</em>.</h1>
        <p className="hc-e-lead"><b>Mumkin</b> means <i>possible</i>. Our coaches work with leaders, professionals and parents across Pakistan and Saudi Arabia to turn a stuck situation into a clear plan, and to stay with you while you act on it.</p>
        <div className="hc-e-cta">
          <Link className="mk-btn hc-e-primary" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>
          <Link className="hc-e-ghost" href="#watch"><span><Icon name="play" className="solid" /></span>Watch our coaches at work</Link>
        </div>
        <p className="hc-e-note">6 questions, about 90 seconds. Your first conversation is free, with no commitment.</p>
        <ul className="hc-e-proof">
          <li><b>{coaches.length}</b> coaches trained with Erickson, Marshall Goldsmith and Mars Venus</li>
          <li><b>{history.length}</b> free workshops and Majlis since {since}</li>
          <li><b>{books.length}</b> books written by our coaches</li>
        </ul>
      </div>
    </section>
  );
}
