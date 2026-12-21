import type { Metadata } from 'next';
import TalkForm from '@/components/TalkForm';

export const metadata: Metadata = {
  title: 'Talk to us: Tell us what you’re working on.',
  description: 'Tell us what your leaders and teams need. We’ll arrange a short call, then send a proposal with coaches, format and measures.',
};

export default function Talk() {
  return (
    <section className="talk">
      <div className="talk-inner">
        <h1 className="mk-h display">Tell us what you’re working on.</h1>
        <p className="lead">A short call to understand your goals, then a proposal with coaches, format and measures.</p>
        <TalkForm />
      </div>
    </section>
  );
}
