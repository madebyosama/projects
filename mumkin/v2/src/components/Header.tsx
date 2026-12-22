'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { site } from '@/content/site';
import { books } from '@/content/library';

// Secondary links in the menu, from the footer.
const more = [['Talk to us', '/talk'], ['Become a coach', '/become-a-coach'], ['FAQ', '/faq'], ['Contact', '/contact']];

export default function Header() {
  const path = usePathname();
  // Menu: `open` drives the wipe; `shown` keeps it in the page until the closing wipe has finished.
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  // Mark Manson style: only the logo and the burger, from the start. Hero pages lay them over the hero.
  const onHero = ['/', '/about', '/for-business', '/workshops', '/books', '/talk'].includes(path) || path.startsWith('/books/');
  const darkHero = ['/', '/about', '/for-business', '/workshops'].includes(path);
  // Over the hero the logo keeps its real colours (white version on dark heroes, colour version on light ones);
  // past the hero it switches to the blended black-or-light version that reads on any section.
  const [tone, setTone] = useState<'dark' | 'light' | null>(null);
  // Fades run only once a page has settled, so a reload or a page change swaps the header instantly.
  const [readyPath, setReadyPath] = useState('');
  const ready = readyPath === path;
  // Hidden while scrolling down, back on any scroll up.
  const [away, setAway] = useState(false);
  const lastY = useRef(0);
  useLayoutEffect(() => {
    const onScroll = () => {
      const h = document.querySelector('.site-header')?.clientHeight ?? 72;
      const below = (el: Element | null) => !!el && el.getBoundingClientRect().bottom > h;
      // Next keeps pages you've left mounted but hidden: only look at what's showing.
      const shown = (sel: string) => [...document.querySelectorAll(sel)].find((el) => el.getClientRects().length) ?? null;
      const hero = shown('#main > *'); // every page starts in the real colours over its first section
      const band = shown('.ws-hero-band'); // Workshops: dark photo band, then light paper
      // Over a navy section the blended logo turns gold: use the white logo there instead.
      // Look at what is actually painted under the header (a sticky navy panel can sit there covered by the next panel).
      const under = document.elementsFromPoint(innerWidth / 2, h / 2).find((el) => !el.closest('.site-header, .site-menu, .cur'));
      const navy = !!under?.closest('[data-theme="navy"]');
      const y = scrollY;
      if (y !== lastY.current) setAway(y > h && y > lastY.current);
      lastY.current = y;
      setTone(navy ? 'dark' : !below(hero) ? null : darkHero && (!band || below(band)) ? 'dark' : 'light');
    };
    onScroll();
    const t = requestAnimationFrame(() => setReadyPath(path));
    window.addEventListener('scroll', onScroll, { passive: true });
    // After a client-side page change the new page can arrive a moment later: check again when #main's content changes.
    const main = document.getElementById('main');
    const mo = new MutationObserver(onScroll);
    if (main) mo.observe(main, { childList: true });
    return () => { cancelAnimationFrame(t); window.removeEventListener('scroll', onScroll); mo.disconnect(); };
  }, [path, darkHero]);

  const openMenu = () => {
    setShown(true);
    requestAnimationFrame(() => requestAnimationFrame(() => { setOpen(true); closeBtn.current?.focus({ preventScroll: true }); })); // paint first, or the wipe is skipped
  };
  const closeMenu = () => {
    setOpen(false);
    setTimeout(() => setShown(false), 700); // let the reverse wipe finish
    burger.current?.focus({ preventScroll: true });
  };
  useEffect(() => {
    document.documentElement.style.overflow = shown ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && shown && closeMenu();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shown]);

  let n = 0; // stagger order for the menu's fade-in
  const st = () => ({ 'data-stagger': true, style: { '--stagger': n++ } as React.CSSProperties });
  const book = books[0];

  return (
    <>
      <header className={`site-header${tone === 'dark' ? ' over' : tone === 'light' ? ' over-light' : ' folded'}${onHero ? ' on-hero' : ''}${ready ? ' ready' : ''}${away ? ' away' : ''}`}>
        <div className="mk-header wrap">
          <Link href="/" className="brand" aria-label="Mumkin home">
            <img src={tone === 'dark' ? '/images/mumkin-logo-white.png' : '/images/mumkin-logo.png'} alt="Mumkin" className="logo" width={124} height={40} />
          </Link>
          <button ref={burger} type="button" className="nav-burger" aria-expanded={open} aria-controls="site-menu" onClick={openMenu}>
            <span className="sr-only">Open menu</span>
            <span className="nav-burger-bars" aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
      </header>

      {/* Full-screen menu (Mark Manson style): navy wipes down from the top, then the contents fade up one after another. */}
      <div id="site-menu" className={`site-menu${open ? ' is-open' : ''}`} hidden={!shown} role="dialog" aria-modal="true" aria-label="Menu"
        onClick={(e) => (e.target as HTMLElement).closest('a') && closeMenu()}>
        {/* Same box as the header, so the logo and Close sit exactly where the logo and burger were. */}
        <div className="mk-header wrap site-menu-top">
          <Link href="/" className="site-menu-logo" aria-label="Mumkin home"><img src="/images/mumkin-logo-white.png" alt="" width={124} height={40} /></Link>
          <button ref={closeBtn} type="button" className="site-menu-close" onClick={closeMenu}>Close</button>
        </div>
        <div className="site-menu-scroll">
          <nav className="site-menu-content" aria-label="Menu">
            <ul className="site-menu-list">
              {site.nav.flatMap((x) => x.children ?? [x]).map((x) => (
                <li key={x.href} {...st()}><Link href={x.href} aria-current={path.startsWith(x.href) ? 'page' : undefined}>{x.label}</Link></li>
              ))}
            </ul>
            <div className="site-menu-side">
              <ul className="site-menu-more">
                {more.map(([label, href]) => <li key={href} {...st()}><Link href={href}>{label}</Link></li>)}
              </ul>
              {book && (
                <Link className="site-menu-promo" href={`/books/${book.slug}`}>
                  <img src={`/images/books/${book.slug}.webp`} alt="" width={96} height={150} {...st()} />
                  <span {...st()}>{book.title}</span>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
