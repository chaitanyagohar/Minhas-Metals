'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { GRADE_OPTIONS, readFields, validateEnquiry, validateFile, type FieldErrors } from '@/lib/validation';
import { site } from '@/content/site';
import { Btn } from './Btn';

type Status = 'idle' | 'submitting' | 'success' | 'error';

function Field({ id, label, error, required, full, hint, children }: { id: string; label: string; error?: string; required?: boolean; full?: boolean; hint?: string; children: ReactNode }) {
  return (
    <div className={`field${full ? ' field-full' : ''}`}>
      <label htmlFor={id}>
        {label}
        {required && <span className="req" aria-hidden="true"> *</span>}
      </label>
      {children}
      {hint && <p className="hint" id={`${id}-hint`}>{hint}</p>}
      <p className="field-error" id={`${id}-error`}>{error}</p>
    </div>
  );
}

export function EnquiryForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [fileName, setFileName] = useState('');
  const [part, setPart] = useState('');
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get('part');
    if (p) setPart(p.slice(0, 120));
  }, []);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  const clear = (k: keyof FieldErrors) =>
    setErrors((e) => {
      if (!e[k]) return e;
      const n = { ...e };
      delete n[k];
      return n;
    });

  const aria = (k: keyof FieldErrors) => ({ 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': `${k}-error`, onInput: () => clear(k) });

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === 'submitting') return;
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const fields = readFields((k) => fd.get(k));
    const raw = fd.get('drawing');
    const file = raw instanceof File && raw.size > 0 ? raw : null;
    const errs = validateEnquiry(fields);
    const fileErr = validateFile(file);
    if (fileErr) errs.drawing = fileErr;
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      const el = form.elements.namedItem(first);
      if (el instanceof HTMLElement) el.focus();
      return;
    }
    setStatus('submitting');
    setMessage('');
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.message || 'Your enquiry could not be sent. Please try again.');
      }
      form.reset();
      setFileName('');
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Your enquiry could not be sent. Please try again.');
    }
  }

  if (status === 'success') {
    return (
      <div className="form-success" role="status" tabIndex={-1} ref={successRef}>
        <p className="label">Enquiry received</p>
        <h2 className="display-m">Thank you for your enquiry.</h2>
        <p>Our team will respond with a quotation stating tooling cost and lead time separately. For urgent requirements, please call <a href={site.phone.href}>{site.phone.display}</a>.</p>
        <div><Btn variant="ghost" icon="↺" onClick={() => setStatus('idle')}>Submit another enquiry</Btn></div>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-labelledby="form-title">
      <h2 id="form-title" className="sr-only">Request a quotation</h2>
      {part && (
        <div className="part-chip">
          <span className="label">Enquiring about</span>
          <strong>{part}</strong>
        </div>
      )}
      <input type="hidden" name="part" value={part} />
      <Field id="name" label="Full name" required error={errors.name}>
        <input id="name" name="name" autoComplete="name" required {...aria('name')} />
      </Field>
      <Field id="company" label="Company" error={errors.company}>
        <input id="company" name="company" autoComplete="organization" {...aria('company')} />
      </Field>
      <Field id="email" label="Work email" required error={errors.email}>
        <input id="email" name="email" type="email" autoComplete="email" required placeholder="name@company.com" {...aria('email')} />
      </Field>
      <Field id="phone" label="Phone" required error={errors.phone}>
        <input id="phone" name="phone" type="tel" autoComplete="tel" required placeholder="+91 98765 43210" {...aria('phone')} />
      </Field>
      <Field id="grade" label="Material grade" error={errors.grade}>
        <select id="grade" name="grade" defaultValue="" {...aria('grade')}>
          <option value="">Select a material</option>
          {GRADE_OPTIONS.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </Field>
      <Field id="volume" label="Annual volume (pieces)" error={errors.volume}>
        <input id="volume" name="volume" inputMode="numeric" placeholder="5000" {...aria('volume')} />
      </Field>
      <Field id="targetPrice" label="Target price" error={errors.targetPrice} full hint="Per piece, in rupees or your currency.">
        <input id="targetPrice" name="targetPrice" placeholder="₹ 450 per piece" {...aria('targetPrice')} />
      </Field>
      <Field id="message" label="Component details" required full error={errors.message}>
        <textarea id="message" name="message" required rows={5} placeholder="Part name, application, weight, machining requirements and timelines." {...aria('message')} />
      </Field>
      <div className="field field-full">
        <span className="field-title" id="drawing-label">Drawing</span>
        <input id="drawing" name="drawing" type="file" className="file-input" accept=".pdf,.dwg,.dxf,.step,.stp,.igs,.iges,.png,.jpg,.jpeg" aria-describedby="drawing-error drawing-hint" aria-invalid={errors.drawing ? true : undefined} onChange={(e) => { setFileName(e.target.files?.[0]?.name ?? ''); clear('drawing'); }} />
        <label htmlFor="drawing" className="dropzone">
          <span className="dropzone-icon" aria-hidden="true">↑</span>
          <span>{fileName || 'Attach your drawing'}</span>
        </label>
        <p className="hint" id="drawing-hint">PDF, DWG, DXF, STEP, IGES, PNG or JPG, up to 4 MB.</p>
        <p className="field-error" id="drawing-error">{errors.drawing}</p>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="field field-full">
        <label className="checkbox">
          <input type="checkbox" name="consent" value="yes" aria-describedby="consent-error" aria-invalid={errors.consent ? true : undefined} onChange={() => clear('consent')} />
          <span>I agree that {site.name} may use these details to respond to my enquiry, as described in the <Link href="/privacy">privacy notice</Link>.</span>
        </label>
        <p className="field-error" id="consent-error">{errors.consent}</p>
      </div>
      {status === 'error' && <p className="form-alert" role="alert">{message}</p>}
      <div className="form-submit">
        <Btn type="submit" busy={status === 'submitting'}>{status === 'submitting' ? 'Submitting…' : 'Submit enquiry'}</Btn>
        <p className="hint">Our quotation states tooling cost and lead time separately.</p>
      </div>
    </form>
  );
}
