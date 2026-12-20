import Link from 'next/link';
import { site } from '@/content/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <img src="/images/mumkin-logo-white.png" alt="Mumkin" width={124} height={40} className="footer-logo" />
        <div className="footer-cols">
          {site.footer.map((col) => (
            <div key={col.title}>
              <h2>{col.title}</h2>
              {col.links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </div>
          ))}
          <div>
            <h2>Get in touch</h2>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
          </div>
        </div>
        {/* shortcut: year is static because Next 16 blocks new Date() in prerendered pages; move to the site global with the CMS */}
        <p className="footer-legal">
          <span>© 2026 Mumkin</span><span>Islamabad · Riyadh</span>
          <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/refunds">Booking and refund policy</Link>
        </p>
      </div>
    </footer>
  );
}
