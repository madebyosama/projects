'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/Icon';
import { signOut } from './actions';

const links = [['/app', 'Overview', 'chart'], ['/app/bookings', 'Bookings', 'calendar'], ['/app/coaches', 'Coaches', 'users'], ['/app/availability', 'Availability', 'clock'], ['/app/content', 'Content', 'book']] as const;

export default function Sidebar() {
  const path = usePathname();
  const on = (href: string) => (href === '/app' ? path === '/app' : path.startsWith(href));
  return (
    <aside className="ax-side">
      <Link href="/app" className="ax-brand"><img src="/images/mumkin-logo.png" alt="Mumkin" width={112} height={36} /><span>Staff</span></Link>
      <nav aria-label="App" className="ax-nav">
        {links.map(([href, label, icon]) => (
          <Link key={href} href={href} aria-current={on(href) ? 'page' : undefined}><Icon name={icon} /> {label}</Link>
        ))}
      </nav>
      <div className="ax-side-foot">
        <a href="/" target="_blank" rel="noreferrer"><Icon name="external" /> View website</a>
        <form action={signOut}><button><Icon name="back" /> Sign out</button></form>
      </div>
    </aside>
  );
}
