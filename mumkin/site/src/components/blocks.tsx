import Link from 'next/link';
import type { Coach } from '@/content/coaches';
import { initials } from '@/content/coaches';
import type { Area } from '@/content/areas';
import type { Book } from '@/content/library';
import Icon from './Icon';

export function Portrait({ coach, className = '' }: { coach: Coach; className?: string }) {
  return coach.photo
    ? <img src={coach.photo} alt={`${coach.name}, ${coach.headline.toLowerCase()}`} className={className} loading="lazy" />
    : <div className={`mk-mono ${className}`} role="img" aria-label={`${coach.name}, photo coming`}>{initials(coach.name)}</div>;
}

export function CoachFacts({ coach }: { coach: Coach }) {
  return (
    <ul className="chips" aria-label="Details">
      {coach.city && <li><Icon name="pin" />{coach.city}</li>}
      {coach.formats.map((f) => <li key={f}><Icon name={f === 'Online' ? 'video' : 'users'} />{f === 'In person' && coach.city ? `In person` : f}</li>)}
      <li><Icon name="globe" />{coach.languages.join(', ')}</li>
    </ul>
  );
}

export function CoachCard({ coach, compare }: { coach: Coach; compare?: React.ReactNode }) {
  return (
    <article className="coach-card">
      <div className="coach-card-top">
        <Link href={`/coaches/${coach.slug}`} className="avatar" tabIndex={-1} aria-hidden="true"><Portrait coach={coach} /></Link>
        <div>
          <h3><Link href={`/coaches/${coach.slug}`}>{coach.name}</Link></h3>
          <p className="headline">{coach.headline}</p>
        </div>
      </div>
      <CoachFacts coach={coach} />
      <p className="next"><Icon name="calendar" /> Next available: {coach.nextFree.split(',')[0]}</p>
      <p className="price-line">Free 20-min discovery call · Sessions from PKR 00,000</p>
      <div className="coach-card-foot">
        <Link className="mk-btn secondary" href={`/coaches/${coach.slug}`}>View profile<span className="sr-only">: {coach.name}</span></Link>
        {compare}
      </div>
    </article>
  );
}

export function AreaTile({ area }: { area: Area; count?: number }) {
  return (
    <Link className="mk-area" href={`/coaching/${area.slug}`}>
      <h3>{area.name}</h3>
      <p>{area.line}</p>
      <span className="go">See coaches <Icon name="arrow" className="mk-flip" /></span>
    </Link>
  );
}

export function SectionHead({ eyebrow, title, text, action }: { eyebrow?: string; title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <span className="mk-eyebrow">{eyebrow}</span>}
        <h2 className="mk-h h2">{title}</h2>
        {text && <p className="lead-sm">{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHero({ eyebrow, title, text, children }: { eyebrow?: string; title: string; text?: string; children?: React.ReactNode; tone?: string }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        {eyebrow && <span className="mk-eyebrow">{eyebrow}</span>}
        <h1 className="mk-h display">{title}</h1>
        {text && <p className="lead">{text}</p>}
        {children}
      </div>
    </section>
  );
}

export function Crumbs({ items }: { items: [string, string?][] }) {
  return (
    <nav aria-label="Breadcrumb" className="mk-crumbs">
      {items.map(([label, href], i) => (
        <span key={label}>{href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}{i < items.length - 1 && ' / '}</span>
      ))}
    </nav>
  );
}

export function ClosingBand({ title = 'Not sure where to start?', text = 'Answer 6 questions and we will suggest the right coach.' }: { title?: string; text?: string }) {
  return (
    <section className="closing">
      <div className="wrap closing-inner">
        <h2 className="mk-h h2">{title}</h2>
        <p className="lead">{text}</p>
        <Link className="mk-btn lg" href="/match">Find my coach</Link>
      </div>
    </section>
  );
}

export function NotSure() {
  return (
    <div className="not-sure">
      <div>
        <h3 className="mk-h h3">Can’t decide?</h3>
        <p>Answer 6 questions and we’ll suggest 3 coaches.</p>
      </div>
      <Link className="mk-btn" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>
    </div>
  );
}

export function Cover({ b }: { b: Book }) {
  return (
    <div className={`mk-cover ${b.tone}`} lang={b.language === 'Urdu' ? 'ur-Latn' : undefined}>
      <span className="brandline">Mumkin · Books</span>
      <span className="title">{b.title}</span>
      <span className="brandline">{b.author}</span>
    </div>
  );
}

