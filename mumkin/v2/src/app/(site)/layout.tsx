import { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Cursor from '@/components/Cursor';
import SmoothScroll from '@/components/SmoothScroll';

// The public website's chrome. The staff app (/app, /login) has its own.
export default function SiteLayout({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
  return (
    <>
      {/* Splash: navy curtain with the logo that lifts away on first load; pure CSS, so it never sticks if JS fails. */}
      <div className="curtain" aria-hidden="true"><img src="/images/mumkin-logo-white.png" alt="" width={186} height={60} /></div>
      <Cursor />
      <SmoothScroll />
      <a href="#main" className="skip">Skip to content</a>
      <div className="preview-bar" role="note" hidden>{/* hidden for now; remove `hidden` to show it again */}Preview: sample prices and bank details. Do not send money.</div>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      {/* The popup slot reads the request to know where you came from, so it streams in behind Suspense. */}
      <Suspense fallback={null}>{modal}</Suspense>
    </>
  );
}
