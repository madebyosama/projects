import Header from '@/components/Header';
import Footer from '@/components/Footer';

// The public website's chrome. The staff app (/app, /login) has its own.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <div className="preview-bar" role="note" hidden>{/* hidden for now; remove `hidden` to show it again */}Preview: sample prices and bank details. Do not send money.</div>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
