import Link from 'next/link';
import Icon from '@/components/Icon';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <>
    <Header />
    <main id="main">
    <section className="section match-page">
      <div className="wrap" style={{ maxInlineSize: 720 }}>
        <span className="mk-eyebrow">Page not found</span>
        <h1 className="mk-h display" style={{ marginBlockStart: 16 }}>This page has moved on</h1>
        <p className="lead">The page you’re looking for isn’t here. Let’s get you somewhere useful.</p>
        <div className="btn-row">
          <Link className="mk-btn" href="/match">Find my coach <Icon name="arrow" className="mk-flip" /></Link>
          <Link className="mk-btn secondary" href="/">Go to home</Link>
        </div>
      </div>
    </section>
    </main>
    <Footer />
    </>
  );
}
