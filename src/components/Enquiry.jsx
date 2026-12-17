import { useState } from 'react';
import { ENQUIRY_URL } from '../config.js';

const EMPTY = { name: '', business: '', email: '', phone: '', city: '', message: '' };

function validate(f) {
  const e = {};
  if (!f.name.trim()) e.name = 'This field is required';
  if (!f.email.trim()) e.email = 'This field is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Invalid email address';
  const digits = f.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
  if (!f.phone.trim()) e.phone = 'This field is required';
  else if (!/^[6-9]\d{9}$/.test(digits)) e.phone = 'Enter a 10-digit mobile number';
  if (!f.message.trim()) e.message = 'This field is required';
  return e;
}

// Enquiry form in the same minimal style as the tyltaa.com contact form.
// Sends to Formspree (the address is in src/config.js).
export default function Enquiry() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [serverError, setServerError] = useState('');

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`enq-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setStatus('sending');
    setServerError('');
    try {
      const data = new FormData(e.target);
      const digits = form.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
      data.set('phone', `+91 ${digits}`);
      data.set('_subject', `New PULSE enquiry from ${form.name.trim()}${form.business.trim() ? ` (${form.business.trim()})` : ''}`);
      const res = await fetch(ENQUIRY_URL, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (res.ok) {
        setStatus('sent');
        setForm(EMPTY);
        return;
      }
      const body = await res.json().catch(() => ({}));
      setServerError(body.errors?.map((x) => x.message).join(', ') || 'Something went wrong. Please try again.');
      setStatus('failed');
    } catch {
      setServerError('Could not send. Please check your internet connection and try again.');
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div className="enq-sent" role="status">
        <p className="enq-sent__big">thank you.</p>
        <p>Your enquiry was sent successfully. We will contact you soon.</p>
        <button type="button" className="button-link" onClick={() => setStatus('idle')}>
          <span>Send another</span>
        </button>
      </div>
    );
  }

  const field = (k, ph, props = {}) => (
    <div className={`enq-field ${props.wide ? 'enq-field--wide' : ''}`}>
      {props.prefix ? (
        <div className={`enq-prefix ${errors[k] ? 'inputError' : ''}`}>
          <span>{props.prefix}</span>
          <input id={`enq-${k}`} name={k} value={form[k]} onChange={set(k)} placeholder={ph} {...props.input} />
        </div>
      ) : props.textarea ? (
        <textarea id={`enq-${k}`} name={k} value={form[k]} onChange={set(k)} placeholder={ph} className={errors[k] ? 'inputError' : ''} />
      ) : (
        <input id={`enq-${k}`} name={k} value={form[k]} onChange={set(k)} placeholder={ph} className={errors[k] ? 'inputError' : ''} {...props.input} />
      )}
      {errors[k] && <span className="enq-error">{errors[k]}</span>}
    </div>
  );

  return (
    <form className="enq" onSubmit={onSubmit} noValidate>
      {field('name', 'Name *', { input: { autoComplete: 'name' } })}
      {field('business', 'Business name', { input: { autoComplete: 'organization' } })}
      {field('email', 'Email *', { input: { type: 'email', autoComplete: 'email' } })}
      {field('phone', 'Mobile number *', { prefix: '+91', input: { type: 'tel', inputMode: 'numeric', autoComplete: 'tel-national' } })}
      {field('city', 'City', { wide: true, input: { autoComplete: 'address-level2' } })}
      {field('message', 'What do you sell and what would you like to promote? *', { wide: true, textarea: true })}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="enq-trap" aria-hidden="true" />
      {serverError && (
        <p className="enq-server" role="alert">
          {serverError}
        </p>
      )}
      <button type="submit" className="c-btn" disabled={status === 'sending'}>
        <span>{status === 'sending' ? 'Sending…' : 'Send enquiry'}</span>
      </button>
    </form>
  );
}
