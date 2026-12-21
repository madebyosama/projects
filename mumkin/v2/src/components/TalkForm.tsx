import DemoForm from './DemoForm';

// The "Talk to us" questions, shared by the /talk page and its popup.
export default function TalkForm() {
  return (
    <DemoForm id="consult" stepped submit="Send my request" success="Thank you. We’ll be in touch to arrange a first conversation."
      fields={[
        { name: 'goal', label: 'What would you like to achieve?', type: 'textarea', help: 'A sentence or two is plenty.' },
        { name: 'interest', label: 'What kind of support?', type: 'select', options: ['Executive coaching', 'Leadership development', 'Team coaching', 'A workshop', 'Not sure yet'] },
        { name: 'size', label: 'How many people?', type: 'select', options: ['1–10', '11–50', '51–200', '200+'] },
        { name: 'name', label: 'Your name', autoComplete: 'name' },
        { name: 'org', label: 'Your organisation', autoComplete: 'organization' },
        { name: 'email', label: 'Your work email', type: 'email', autoComplete: 'email' },
        { name: 'phone', label: 'A number we can call', type: 'phone', optional: true },
      ]} />
  );
}
