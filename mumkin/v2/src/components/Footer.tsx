'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/content/site';
import Icon from './Icon';

const icons = ['facebook', 'instagram', 'linkedin', 'youtube']; // any other network falls back to a link icon

export default function Footer() {
  if (usePathname() === '/') return <HomeFooter />;
  return (
    <footer className="mk-footer">
      <div className="wrap">
        <div className="grid footer-grid">
          <div className="footer-brand">
            <img src="/images/mumkin-logo-white.png" alt="Mumkin" width={124} height={40} />
            <p>{site.footerLine}</p>
            <a href={`mailto:${site.email}`} className="inline"><Icon name="mail" /> {site.email}</a>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="inline"><Icon name="phone" /> {site.phone}</a>
            <ul className="social" aria-label="Mumkin on social media">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`} title={s.label}>
                    <Icon name={icons.includes(s.label.toLowerCase()) ? s.label.toLowerCase() : 'external'} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {site.footer.map((col) => (
            <div key={col.title}>
              <h6>{col.title}</h6>
              {col.links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
            </div>
          ))}
        </div>
        <div className="bottom">
          {/* shortcut: year is static because Next 16 blocks new Date() in prerendered pages; move to the site global with the CMS */}
          <span>© 2026 Mumkin</span>
          <span className="legal">
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

// Home only: the research/Loved footer. Big page links, the two ways to reach us, then one quiet line.
function HomeFooter() {
  const wa = `https://wa.me/${site.phone.replace(/\D/g, '')}`;
  return (
    <footer className="mk-footer home-foot">
      <div className="wrap">
        <div className="home-foot-grid">
          <div>
            <img className="home-foot-logo" src="/images/mumkin-logo-white.png" alt="Mumkin" width={124} height={40} />
            <nav aria-label="Footer">
              {site.nav.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
            </nav>
          </div>
          <div>
            <ul>
              <li><a href={`mailto:${site.email}`}><span><small>Email</small><b>{site.email}</b></span><Icon name="arrow" className="mk-flip" /></a></li>
              <li><a href={wa} target="_blank" rel="noopener noreferrer"><span><small>WhatsApp</small><b>{site.phone}</b></span><Icon name="arrow" className="mk-flip" /></a></li>
            </ul>
          </div>
        </div>
        <div className="bottom">
          <div className="home-foot-social">
            {site.social.map((x) => (
              <a key={x.href} href={x.href} target="_blank" rel="noopener noreferrer">
                <Icon name={icons.includes(x.label.toLowerCase()) ? x.label.toLowerCase() : 'external'} />{x.label}
              </a>
            ))}
          </div>
          <span className="legal">
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms</Link>
            <span>© 2026 Mumkin</span>
          </span>
        </div>
        <p className="home-foot-line" aria-hidden="true">{site.tagline}.</p>
      </div>
    </footer>
  );
}
