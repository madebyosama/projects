import Link from 'next/link';
import { signOut } from './actions';

const tabs = [['/app', 'Overview'], ['/app/bookings', 'Bookings'], ['/app/availability', 'Availability'], ['/app#content', 'Content']] as const;

export default function AppNav({ now, title, children }: { now: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="section-head" style={{ marginBlockEnd: 'var(--space-8)' }}>
      <div>
        <span className="mk-eyebrow">Mumkin app</span>
        <h1 className="mk-h h1" style={{ marginBlock: '16px 12px' }}>{title}</h1>
        <nav aria-label="App" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {tabs.map(([href, label]) => (
            <Link key={href} href={href} className="mk-chip" aria-current={now === href ? 'page' : undefined}
              style={now === href ? { background: 'var(--brand)', borderColor: 'var(--brand)', color: 'var(--on-brand)' } : undefined}>{label}</Link>
          ))}
        </nav>
        {children}
      </div>
      <form action={signOut}><button className="mk-btn secondary sm">Sign out</button></form>
    </div>
  );
}
