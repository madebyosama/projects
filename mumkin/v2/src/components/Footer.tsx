import Link from 'next/link';
import { site } from '@/content/site';
import Icon from './Icon';

const icons = ['facebook', 'instagram', 'linkedin', 'youtube']; // any other network falls back to a link icon

export default function Footer() {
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
          <span>© 2026 Mumkin · Islamabad · Riyadh</span>
          <span className="legal">
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/refunds">Booking and refund policy</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
