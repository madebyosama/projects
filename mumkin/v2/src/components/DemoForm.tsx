'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import Icon from './Icon';

export type F = {
  name: string; label: string; type?: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'checks' | 'file';
  options?: string[]; optional?: boolean; help?: string; full?: boolean; max?: number; autoComplete?: string;
};

// Preview form: checks fields like the real one, shows the confirmation, sends nothing.
function validate(f: F, fd: FormData): string {
  const v = String(fd.get(f.name) ?? '').trim();
  if (f.type === 'checks') {
    const n = fd.getAll(f.name).length;
    if (!n && !f.optional) return `Please choose at least one.`;
    if (f.max && n > f.max) return `Choose up to ${f.max}.`;
    return '';
  }
  if (!v) return f.optional ? '' : `Please add your ${f.label.toLowerCase()}.`;
  if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) return 'That email doesn’t look right. Please check it.';
  if (f.type === 'tel' && !/^\+\d[\d\s-]{7,}$/.test(v)) return 'Please include your country code, for example +92 or +966.';
  return '';
}

// stepped: one question at a time, Next checks only the question on screen; the last step submits the whole form.
export default function DemoForm({ fields, submit, under, success, id, stepped }: { fields: F[]; submit: string; under?: string; success: string; id?: string; stepped?: boolean }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState(0);
  const last = !stepped || step === fields.length - 1;
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLFormElement>(null);

  if (sent) {
    return (
      <div className="form-card" id={id} role="status">
        <div className="done-mark" aria-hidden="true"><Icon name="check" size={32} /></div>
        <h3 className="mk-h h3">{success}</h3>
        <p className="mk-muted" style={{ marginBlockStart: 12 }}>Preview: nothing was sent.</p>
        <div className="btn-row" style={{ marginBlockStart: 16 }}><Link className="mk-btn secondary" href="/coaches">Meet our coaches</Link></div>
      </div>
    );
  }

  const blur = (f: F) => {
    if (!ref.current) return;
    const m = validate(f, new FormData(ref.current));
    setErrors((e) => { const n = { ...e }; if (m) n[f.name] = m; else delete n[f.name]; return n; });
  };
  const a11y = (f: F) => ({
    id: `${id ?? 'f'}-${f.name}`, name: f.name,
    'aria-invalid': errors[f.name] ? (true as const) : undefined,
    'aria-describedby': errors[f.name] ? `${id ?? 'f'}-${f.name}-err` : f.help ? `${id ?? 'f'}-${f.name}-help` : undefined,
    onBlur: () => errors[f.name] && blur(f),
    onChange: () => errors[f.name] && blur(f),
  });

  return (
    <form ref={ref} id={id} className={`form-card${stepped ? ' stepped' : ''}`} noValidate onSubmit={(e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      if (!last) {
        const f = fields[step], m = validate(f, fd), next = fields[step + 1];
        setErrors(m ? { [f.name]: m } : {});
        if (m) document.getElementById(`${id ?? 'f'}-${f.name}`)?.focus();
        else { setStep(step + 1); setTimeout(() => document.getElementById(`${id ?? 'f'}-${next.name}`)?.focus()); }
        return;
      }
      const errs: Record<string, string> = {};
      fields.forEach((f) => { const m = validate(f, fd); if (m) errs[f.name] = m; });
      setErrors(errs);
      if (Object.keys(errs).length) document.getElementById(`${id ?? 'f'}-${Object.keys(errs)[0]}`)?.focus();
      else setSent(true);
    }}>
      {Object.keys(errors).length > 1 && (
        <div className="mk-alert danger alert-wrap" role="alert"><Icon name="info" /><div><b>{Object.keys(errors).length} things to check</b>{fields.filter((f) => errors[f.name]).map((f) => f.label).join(' · ')}</div></div>
      )}
      <div className="form-grid">
        {stepped && <p className="mk-cap step-count">{step + 1} of {fields.length}</p>}
        {fields.map((f, i) => {
          const fid = `${id ?? 'f'}-${f.name}`;
          const label = <>{f.label}{f.optional && <span className="opt"> (optional)</span>}</>;
          return (
            <div key={f.name} hidden={stepped && i !== step} className={`field ${stepped || f.full || f.type === 'textarea' || f.type === 'checks' ? 'full' : ''}`}>
              {f.type === 'checks' ? (
                <fieldset style={{ border: 0, padding: 0, margin: 0 }} aria-describedby={errors[f.name] ? `${fid}-err` : undefined}>
                  <legend className="mk-legend" style={{ font: 'var(--text-label)' }}>{label}</legend>
                  <div className="checks-grid">
                    {f.options!.map((o) => <label key={o} className="mk-check"><input type="checkbox" name={f.name} value={o} onChange={() => errors[f.name] && blur(f)} /> {o}</label>)}
                  </div>
                </fieldset>
              ) : (
                <>
                  <label htmlFor={fid}>{label}</label>
                  {f.type === 'textarea' ? <textarea className="mk-textarea" {...a11y(f)} />
                    : f.type === 'select' ? <select className="mk-select" defaultValue="" {...a11y(f)}><option value="" disabled>Choose</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
                    : f.type === 'file' ? <input type="file" {...a11y(f)} />
                    : <input className="mk-input" type={f.type ?? 'text'} autoComplete={f.autoComplete} {...a11y(f)} />}
                </>
              )}
              {f.help && !errors[f.name] && <span className="help" id={`${fid}-help`}>{f.help}</span>}
              {errors[f.name] && <span className="err" id={`${fid}-err`}><Icon name="info" size={16} /> {errors[f.name]}</span>}
            </div>
          );
        })}
      </div>
      <div className="btn-row" style={{ marginBlockStart: 24 }}>
        {stepped && step > 0 && <button className="mk-btn secondary" type="button" onClick={() => { setErrors({}); setStep(step - 1); }}>Back</button>}
        <button className="mk-btn" type="submit">{last ? submit : 'Next'}</button>
      </div>
      {under && <p className="mk-cap" style={{ margin: '8px 0 0' }}>{under}</p>}
      <p className="consent">We’ll use your details only to reply to you. See our <Link href="/privacy">privacy policy</Link>.</p>
    </form>
  );
}
