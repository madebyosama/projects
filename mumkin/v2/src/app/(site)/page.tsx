import Link from 'next/link';
import Icon from '@/components/Icon';
import { ClosingBand } from '@/components/blocks';
import { LogoLane, Numbers, ThreeWays } from '@/components/Loved';
import Testimonials from '@/components/Testimonials';
// Hero concepts A–D are saved in components/hero-examples and hidden; uncomment this import and <HeroExamples /> below to show them again.
// import HeroExamples from '@/components/hero-examples';
import VideoBg from '@/components/hero-examples/concept-e/VideoBg';
import '@/components/hero-examples/concept-e/concept-e.css';


export default function Home() {
  return (
    <>
      {/* <HeroExamples /> */}
      {/* Centred video hero (Akaneya style). The earlier left-aligned version is ConceptE, kept in /archive. */}
      <section className="hc-e" aria-labelledby="hc-e-title">
        <VideoBg src="/videos/hero-trailer.mp4" poster="/images/hero-trailer.webp" /> {/* trailer cut: Mixkit and Pexels stock, ending on Nayyer (sources in docs/decisions.md) */}
        <div className="hc-e-shade" />
        <div className="wrap hc-e-inner hc-e-centre">
          <h1 id="hc-e-title" className="hc-e-title">We grow people<br /> who grow <em>you</em>.</h1>
          <p className="hc-e-lead">For leaders and their teams, worldwide.</p>
          <div className="hc-e-cta"><Link className="mk-btn hc-e-primary" href="/talk">Talk to us <Icon name="arrow" className="mk-flip" /></Link></div>
        </div>
        <LogoLane white />
      </section>


      <ThreeWays title={false} />

      <section className="section band" data-theme="navy" aria-labelledby="h-org">
        <div className="wrap band-grid">
          <div>
            <h2 id="h-org" className="mk-h display">Strong teams start with leaders who keep growing.</h2>
            <p className="lead">Coaching and workshops for leaders and their teams, from coaches who have led teams themselves.</p>
            <div className="btn-row"><Link className="mk-btn" href="/for-business">For organisations <Icon name="arrow" className="mk-flip" /></Link></div>
          </div>
          <div className="band-media"><img src="/images/mumkin/faisal-presenting.webp" alt="" loading="lazy" /><span className="tag">For the people behind the progress.</span></div>
        </div>
      </section>

      <Testimonials />

      <Numbers />

      <ClosingBand title="Let’s talk about your team." text="One conversation with your HR or leadership team is where it starts." cta={['Talk to us', '/talk']} />
    </>
  );
}
