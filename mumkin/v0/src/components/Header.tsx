'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site } from '@/content/site';
import Icon from './Icon';

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="mk-header wrap">
        <Link href="/" className="brand" aria-label="Mumkin home">
          <img src="/images/mumkin-logo.png" alt="Mumkin" className="logo" width={124} height={40} />
        </Link>
        <nav aria-label="Main" className="desk-nav">
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? 'page' : undefined}>{n.label}</Link>
          ))}
        </nav>
        <div className="actions">
          <Link className="mk-btn secondary desk-cta" href="/match">Find my coach</Link>
          <button className="mk-burger" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} label={open ? 'Close menu' : 'Open menu'} />
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav className="mk-menu" aria-label="Mobile" onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}>
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}<Icon name="arrow" className="mk-flip" /></Link>
          ))}
          <Link href="/services">Services<Icon name="arrow" className="mk-flip" /></Link>
          <Link href="/contact">Contact<Icon name="arrow" className="mk-flip" /></Link>
        </nav>
        <div className="mobile-menu-foot" onClick={() => setOpen(false)}>
          <Link className="mk-btn block" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>
          <p className="mk-cap">6 questions, about 90 seconds. Your first call is free.</p>
        </div>
      </div>
    </header>
  );
}
