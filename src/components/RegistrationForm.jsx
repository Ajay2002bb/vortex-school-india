import React, { useState } from 'react';
import styles from '../styles/App.module.css';

const initialValues = { name: '', email: '', organisation: '', consent: false };

export default function RegistrationForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const update = (event) => {
    const { name, value, checked, type } = event.target;
    setValues(current => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setErrors(current => ({ ...current, [name]: '' }));
    if (status !== 'idle') { setStatus('idle'); setMessage(''); }
  };

  const validate = () => {
    const next = {};
    if (values.name.trim().length < 2 || values.name.trim().length > 90) next.name = 'Enter a name between 2 and 90 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()) || values.email.trim().length > 254) next.email = 'Enter a valid email address.';
    if (values.organisation.trim().length > 120) next.organisation = 'Organisation must be 120 characters or fewer.';
    if (!values.consent) next.consent = 'Please agree to be contacted about learning programs.';
    return next;
  };

  const submit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus('invalid');
      setMessage('Please correct the highlighted fields.');
      return;
    }
    setStatus('loading');
    setMessage('');
    const apiBase = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8765').replace(/\/$/, '');
    try {
      const response = await fetch(`${apiBase}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: values.name.trim(), email: values.email.trim(), organisation: values.organisation.trim(), consent: values.consent }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.status === 201 && result.status === 'recorded') {
        setStatus('success');
        setMessage('Thank you. Your interest has been recorded.');
        setValues(initialValues);
        setErrors({});
      } else if (response.status === 422 && result.errors) {
        setErrors(result.errors);
        setStatus('error');
        setMessage('Please review the details and try again.');
      } else {
        setStatus('error');
        setMessage(result.error || 'Unable to save your interest. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage('Unable to save your interest. Please try again.');
    }
  };

  return (
    <section className={styles.registration} id="register" aria-labelledby="register-heading">
      <div className={styles.registrationInner}>
        <div className={styles.registrationIntro}>
          <h2 id="register-heading">Start your learning journey</h2>
          <p>Register your interest and we will share next steps.</p>
        </div>
        <form className={styles.form} onSubmit={submit} noValidate>
          <div className={styles.fieldGrid}>
            <div className={styles.field}>
              <label className={styles.visuallyHidden} htmlFor="full-name">Full name *</label>
              <input id="full-name" name="name" autoComplete="name" placeholder="Full name *" value={values.name} onChange={update} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
              {errors.name && <span className={styles.fieldError} id="name-error">{errors.name}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.visuallyHidden} htmlFor="email-address">Email address *</label>
              <input id="email-address" name="email" type="email" autoComplete="email" placeholder="Email address *" value={values.email} onChange={update} required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
              {errors.email && <span className={styles.fieldError} id="email-error">{errors.email}</span>}
            </div>
            <div className={`${styles.field} ${styles.fullField}`}>
              <label className={styles.visuallyHidden} htmlFor="organisation">Organisation (optional)</label>
              <input id="organisation" name="organisation" placeholder="Organisation (optional)" value={values.organisation} onChange={update} aria-invalid={Boolean(errors.organisation)} aria-describedby={errors.organisation ? 'organisation-error' : undefined} />
              {errors.organisation && <span className={styles.fieldError} id="organisation-error">{errors.organisation}</span>}
            </div>
          </div>
          <div className={styles.consentField}>
            <input id="consent" name="consent" type="checkbox" checked={values.consent} onChange={update} required aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} />
            <label htmlFor="consent">I agree to be contacted about learning programs.</label>
          </div>
          {errors.consent && <span className={styles.fieldError} id="consent-error">{errors.consent}</span>}
          <button className={styles.submitButton} type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Submitting…' : 'Submit interest'}</button>
          <p className={`${styles.formMessage} ${status === 'success' ? styles.successMessage : ''}`} role="status" aria-live="polite">{message}</p>
        </form>
      </div>
    </section>
  );
}
