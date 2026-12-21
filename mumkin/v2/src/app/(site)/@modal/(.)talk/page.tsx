import Modal from '@/components/Modal';
import TalkForm from '@/components/TalkForm';

// A link to /talk from inside the site opens this popup over the current page; visiting /talk directly shows the full page.
export default function TalkModal() {
  return (
    <Modal label="Talk to us">
      <h2 className="mk-h h2">Tell us what you’re working on.</h2>
      <p className="lead">A short call to understand your goals, then a proposal with coaches, format and measures.</p>
      <TalkForm />
    </Modal>
  );
}
