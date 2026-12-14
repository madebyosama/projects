import Link from 'next/link';
import { site } from '@/content/site';
import Icon from './Icon';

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
          </div>
          {site.footer.map((col) => (
            <div key={col.title}>
              <h6>{col.title}</h6>
              {col.links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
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
