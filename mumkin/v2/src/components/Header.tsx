'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useState } from 'react';
import { site } from '@/content/site';
import Icon from './Icon';

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  // Home: the header sits over the hero, transparent, until the page scrolls.
  // Pages that open on a dark hero: the header sits over it, transparent, and hides while scrolling down.
  const overHero = ['/', '/books', '/about', '/for-business', '/workshops'].includes(path);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false); // every page: tucked away while scrolling down, back on any scroll up
  // Fades run only once a page has settled, so a reload or a page change swaps the header instantly.
  const [readyPath, setReadyPath] = useState('');
  const ready = readyPath === path;
  useLayoutEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 0);
      if (Math.abs(y - last) > 4) { setHidden(y > last && y > 80); last = y; }
    };
    onScroll();
    const t = requestAnimationFrame(() => setReadyPath(path));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { cancelAnimationFrame(t); window.removeEventListener('scroll', onScroll); };
  }, [path]);
  const over = overHero && !scrolled && !open;
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header${overHero ? ' on-hero' : ''}${ready ? ' ready' : ''}${over ? ' over' : ''}${hidden && !open ? ' hide' : ''}`}>
      <div className="mk-header wrap">
        <Link href="/" className="brand" aria-label="Mumkin home">
          <img src={over ? '/images/mumkin-logo-white.png' : '/images/mumkin-logo.png'} alt="Mumkin" className="logo" width={124} height={40} />
        </Link>
        <nav aria-label="Main" className="desk-nav">
          {site.nav.map((n) => {
            const here = (n.children ?? [n]).some((c) => path.startsWith(c.href));
            const label = n.children ? `+ ${n.label}` : n.label; // "+" marks a menu with more inside
            const link = <Link key={n.href} href={n.href} aria-current={here ? 'page' : undefined}><span className="roll"><span data-t={label}>{label}</span></span></Link>;
            // Opens on hover and on keyboard focus (focus-within), so no extra toggle button is needed.
            return n.children ? (
              <div key={n.href} className="has-sub">
                {link}
                <div className="sub">{n.children.map((c) => <Link key={c.href} href={c.href} aria-current={path.startsWith(c.href) ? 'page' : undefined}>{c.label}</Link>)}</div>
              </div>
            ) : link;
          })}
        </nav>
        <div className="actions">
          <button className="mk-burger" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} label={open ? 'Close menu' : 'Open menu'} />
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav className="mk-menu" aria-label="Mobile" onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}>
          {site.nav.flatMap((n) => n.children ?? [n]).map((n) => (
            <Link key={n.href} href={n.href}>{n.label}<Icon name="arrow" className="mk-flip" /></Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
