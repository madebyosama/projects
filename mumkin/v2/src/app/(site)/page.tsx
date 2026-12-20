import Link from 'next/link';
import { getCoach } from '@/content/coaches';
import { books } from '@/content/library';
import Icon from '@/components/Icon';
import { Cover, SectionHead } from '@/components/blocks';
// Hero concepts A–D are saved in components/hero-examples and hidden; uncomment this import and <HeroExamples /> below to show them again.
// import HeroExamples from '@/components/hero-examples';
import ConceptE from '@/components/hero-examples/concept-e/ConceptE'; // video hero, shown above the current one for review

const offers = [
  { img: '/images/mumkin/umair-coaching.webp', title: 'Coach your leaders', text: 'One-to-one executive coaching for senior people facing big decisions.' },
  { img: '/images/mumkin/faisal-presenting.webp', title: 'Coach your teams', text: 'Workshops that help teams trust each other and move faster.' },
  { img: '/images/mumkin/nayyer-flipchart.webp', title: 'Build a coaching culture', text: 'We train your managers to coach their own people.' },
];

export default function Home() {
  const featured = ['nayyer-abdul-rab', 'faisal-yasin-khan', 'muhammad-umair-akram'].map((s) => getCoach(s)!);

  return (
    <>
      {/* <HeroExamples /> */}
      <ConceptE />

      <section className="section">
        <div className="wrap">
          <h2 className="mk-h h2 h-title">Bring Mumkin in. Three ways we work with you.</h2>
          <div className="h-offers">
            {offers.map((o) => (
              <Link key={o.title} href="/for-business" className="h-offer">
                <img src={o.img} alt="" loading="lazy" />
                <h3 className="mk-h h3">{o.title}</h3>
                <p>{o.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section" id="coaches">
        <div className="wrap">
          <SectionHead title="The coaches who lead our work" text="They coach executives, managers and teams, one to one and in the room." />
          <div className="h-coaches">
            {featured.map((c) => (
              <Link key={c.slug} href={`/coaches/${c.slug}`} className="h-coach">
                <img src={c.photo} alt="" loading="lazy" />
                <span className="h-coach-cap"><b>{c.name}</b>{c.headline}</span>
              </Link>
            ))}
          </div>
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
