'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { coaches, type Role } from '@/content/coaches';
import type { AreaSlug } from '@/content/areas';
import { match, type Answers } from '@/lib/match';
import Icon from '@/components/Icon';
import { CoachFacts, Portrait } from '@/components/blocks';

const Q2: [string, AreaSlug | 'unsure'][] = [
  ['Leading well at a senior level', 'executive'], ['Becoming a better manager or leader', 'leadership'], ['Starting or growing my business', 'business'],
  ['My next career step or a career change', 'career'], ['Confidence and self-belief', 'mindset'], ['A big change in my life', 'life-transitions'],
  ['Communicating better with people at work', 'teams'], ['Focus, habits and getting things done', 'performance'], ['Motherhood or parenting', 'parenting'],
  ['Stress, emotions and feeling balanced', 'wellbeing'], ['I’m not sure yet', 'unsure'],
];
const Q3: [string, Role][] = [['Senior leader or executive', 'senior'], ['Manager or team lead', 'manager'], ['Business owner or founder', 'owner'], ['Working professional', 'professional'], ['Student or early in my career', 'student'], ['Parent or caregiver', 'parent'], ['Something else', 'other']];
const Q4: [string, NonNullable<Answers['meet']>][] = [['Online by video', 'online'], ['In person in Islamabad', 'islamabad'], ['In person in Riyadh', 'riyadh'], ['Either is fine', 'either']];

export default function Match() {
  const router = useRouter();
  const [step, go] = useState(0); // 0 start, 1-6 questions, 7 results
  const [picks, setPicks] = useState<Answers['picks']>([]);
  const [role, setRole] = useState<Role>();
  const [meet, setMeet] = useState<Answers['meet']>();
  const [langs, setLangs] = useState<string[]>([]);
  const [gender, setGender] = useState<Answers['gender'] | 'none'>();
  const [warn, setWarn] = useState('');
  const [forTeam, setForTeam] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);
  const setStep = (n: number) => { setWarn(''); go(n); };
  useEffect(() => { if (step) head.current?.focus(); }, [step]);

  const canGo = [true, true, picks.length > 0, !!role, !!meet, true, true][step];
  const next = () => (step === 1 && forTeam ? router.push('/for-business#consultation') : canGo ? setStep(step + 1) : setWarn('Please choose an answer to continue.'));
  const out = step === 7 ? match(coaches, { picks, role, meet, langs, gender: gender === 'none' ? undefined : gender }) : null;
  const opt = (label: string, on: boolean, onClick: () => void, type: 'radio' | 'checkbox' = 'radio') => (
    <button key={label} type="button" className="mk-option" role={type} aria-checked={on} onClick={onClick}>
      <span className={`box ${type}`} aria-hidden="true">{on && <Icon name="check" size={14} />}</span>{label}
    </button>
  );

  if (step === 0) {
    return (
      <div className="match-start">
        <span className="mk-eyebrow">Find my match</span>
        <h1 className="mk-h display">Find a coach who fits you, in about 90 seconds.</h1>
        <p className="lead">6 quick questions, no sign-up. Your answers are only used to suggest coaches.</p>
        <div className="btn-row"><button className="mk-btn" onClick={() => setStep(1)}>Start <Icon name="arrow" className="mk-flip" /></button></div>
        <p className="mk-cap" style={{ marginBlockStart: 24 }}>Looking for coaching for your team? <Link href="/for-business#consultation">Talk to us</Link> · Are you a coach? <Link href="/become-a-coach">Join Mumkin</Link></p>
      </div>
    );
  }

  if (step === 7 && out) {
    const area = picks.find((p) => p !== 'unsure');
    return (
      <div>
        <span className="mk-eyebrow">Your matches</span>
        <h1 ref={head} tabIndex={-1} className="mk-h display" style={{ marginBlockStart: 12 }}>{out.results.length ? `Your top ${out.results.length === 1 ? 'coach' : `${out.results.length} coaches`}` : 'We don’t have a close match yet'}</h1>
        <div className="active-chips" style={{ marginBlockStart: 16 }}>
          {picks.map((p) => <span key={p} className="mk-chip">{Q2.find(([, v]) => v === p)![0]}</span>)}
          {role && <span className="mk-chip">{Q3.find(([, v]) => v === role)![0]}</span>}
          {meet && <span className="mk-chip">{Q4.find(([, v]) => v === meet)![0]}</span>}
          <button className="linkbtn" onClick={() => setStep(2)}>Edit answers</button>
        </div>
        {out.relaxed.includes('city') && <div className="mk-alert info alert-wrap"><Icon name="info" /><div>No coach meets in person in {meet === 'riyadh' ? 'Riyadh' : 'Islamabad'} for this yet, so these coaches meet online.</div></div>}
        {out.relaxed.includes('language') && <div className="mk-alert info alert-wrap"><Icon name="info" /><div>Few coaches list that language yet, so we’ve included coaches who coach in English.</div></div>}
        {out.results.length ? (
          <div className="coach-grid">
            {out.results.map(({ coach: c, label, reasons }) => (
              <article key={c.slug} className="coach-card">
                <span className={`mk-badge ${label === 'Strong match' ? 'success' : ''}`} style={{ alignSelf: 'start' }}>{label}</span>
                <div className="coach-card-top">
                  <span className="avatar"><Portrait coach={c} /></span>
                  <div><h3><Link href={`/coaches/${c.slug}`}>{c.name}</Link></h3><p className="headline">{c.headline}</p></div>
                </div>
                <div><b style={{ fontSize: 14 }}>Why we matched you</b>
                  <ul className="tick-list" style={{ marginBlockStart: 8, fontSize: 14 }}>{reasons.map((r) => <li key={r}><Icon name="check" />{r}</li>)}</ul>
                </div>
                <CoachFacts coach={c} />
                <p className="mk-next"><Icon name="calendar" /> Next free call: {c.nextFree} PKT</p>
                <div className="coach-card-foot">
                  <Link className="mk-btn" href={`/coaches/${c.slug}#book`}>Book a free call</Link>
                  <Link className="text-link" href={`/coaches/${c.slug}`}>View profile</Link>
                </div>
                <p className="mk-cap" style={{ margin: 0 }}>Free, no payment, no commitment.</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mk-empty" style={{ marginInline: 0, justifyItems: 'start', textAlign: 'start' }}>
            <h4>No listed coach fits all of this yet</h4>
            <p>Tell us what you need and we’ll suggest someone, or browse all coaches.</p>
            <div className="btn-row" style={{ marginBlockStart: 8 }}><Link className="mk-btn" href="/contact">Let Mumkin find you a coach</Link><Link className="mk-btn secondary" href="/coaches">Browse all coaches</Link></div>
          </div>
        )}
        <div className="btn-row">
          <button className="mk-btn secondary" onClick={() => setStep(2)}>Not quite right? Edit answers</button>
          {area && <Link className="arrow-link" href={`/coaches?area=${area}`}>See all coaches for this area <Icon name="arrow" className="mk-flip" /></Link>}
        </div>
        <p className="fine">These suggestions come from simple rules based on your answers, not a psychological assessment.</p>
      </div>
    );
  }

  const titles = ['', 'Who is the coaching for?', 'What would you like help with?', 'Which best describes you?', 'How would you like to meet?', 'Which languages are you comfortable being coached in?', 'Would you prefer a woman or a man as your coach?'];
  return (
    <div className="match-q">
      <div className="progress-row">
        <span>Question {step} of 6</span>
        <div className="bar" role="progressbar" aria-valuemin={1} aria-valuemax={6} aria-valuenow={step} aria-label="Progress"><i style={{ inlineSize: `${(step / 6) * 100}%` }} /></div>
      </div>
      <h1 ref={head} tabIndex={-1} className="mk-h h1">{titles[step]}</h1>
      {step === 2 && <p className="lead-sm">Choose up to 2.</p>}
      {step >= 5 && <p className="lead-sm">Optional.</p>}
      <div className="options" role={step === 2 || step === 5 ? 'group' : 'radiogroup'} aria-label={titles[step]}>
        {step === 1 && <>{opt('Myself', !forTeam, () => setForTeam(false))}{opt('My team or organisation', forTeam, () => setForTeam(true))}</>}
        {step === 2 && Q2.map(([l, v]) => opt(l, picks.includes(v), () => {
          if (picks.includes(v)) setPicks(picks.filter((p) => p !== v));
          else if (picks.length >= 2) setWarn('Choose up to 2.');
          else { setWarn(''); setPicks([...picks, v]); }
        }, 'checkbox'))}
        {step === 3 && Q3.map(([l, v]) => opt(l, role === v, () => setRole(v)))}
        {step === 4 && Q4.map(([l, v]) => opt(l, meet === v, () => setMeet(v)))}
        {step === 5 && ['English', 'Urdu', 'Arabic'].map((l) => opt(l, langs.includes(l), () => setLangs(langs.includes(l) ? langs.filter((x) => x !== l) : [...langs, l]), 'checkbox'))}
        {step === 6 && ([['No preference', 'none'], ['A woman', 'woman'], ['A man', 'man']] as const).map(([l, v]) => opt(l, gender === v, () => setGender(v)))}
      </div>
      {step === 1 && forTeam && <p className="note"><Icon name="info" />Coaching for a team is planned with you directly. Continue to tell us about your organisation and we’ll get back to you.</p>}
      {step === 2 && picks.includes('wellbeing') && <p className="note"><Icon name="info" />Coaching isn’t a replacement for medical or mental health care. If you’re struggling to cope, please reach out to a doctor or a local helpline.</p>}
      {step === 4 && <p className="mk-cap" style={{ marginBlockStart: 12 }}>Times will show in Pakistan time (PKT).</p>}
      {warn && <p className="err" role="alert" style={{ color: 'var(--danger)', display: 'flex', gap: 6, alignItems: 'center', marginBlockStart: 12 }}><Icon name="info" size={16} />{warn}</p>}
      <div className="btn-row">
        <button className="mk-btn secondary" onClick={() => setStep(step - 1)}><Icon name="back" className="mk-flip" /> Back</button>
        <button className="mk-btn" onClick={next}>{step === 6 ? 'See my matches' : 'Continue'} <Icon name="arrow" className="mk-flip" /></button>
        {step >= 5 && <button className="linkbtn" onClick={() => setStep(step + 1)}>Skip this question</button>}
      </div>
    </div>
  );
}
