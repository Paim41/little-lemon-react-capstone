import { useState } from 'react';
import {
  INITIAL_FORM,
  OCCASIONS,
  TIME_SLOTS,
  bookingSummary,
  isPastSlot,
  localDateString,
  validateReservation,
} from '../utils/reservations.js';
import BookingConfirmation from './BookingConfirmation.jsx';

function FormField({ id, label, error, hint, required = false, children }) {
  return (
    <div className="form-field">
      <label htmlFor={id} className="field-label">{label}{required && <span className="required" aria-hidden="true"> *</span>}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
      {error && <p id={`${id}-error`} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

export default function BookingForm() {
  const [values, setValues] = useState({ ...INITIAL_FORM });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const today = localDateString();
  const maxDateObj = new Date();
  maxDateObj.setDate(maxDateObj.getDate() + 90);
  const maxDate = localDateString(maxDateObj);

  const change = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value, ...(name === 'date' ? { time: '' } : {}) }));
    setErrors((previous) => {
      if (!previous[name] && (name !== 'date' || !previous.time)) return previous;
      const next = { ...previous };
      delete next[name];
      if (name === 'date') delete next.time;
      return next;
    });
  };

  const ariaFor = (field, hint = false) => ({
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `${field}-error` : hint ? `${field}-hint` : undefined,
  });

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = validateReservation(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      // Move focus to the first invalid control for keyboard/screen-reader users.
      const firstInvalid = event.currentTarget.querySelector(`[name="${Object.keys(nextErrors)[0]}"]`);
      firstInvalid?.focus();
      return;
    }
    setSubmitted(bookingSummary(values));
  };

  if (submitted) {
    return <BookingConfirmation booking={submitted} onNewBooking={() => {
      setSubmitted(null);
      setValues({ ...INITIAL_FORM });
      setErrors({});
    }} />;
  }

  return (
    <form className="booking-form" noValidate onSubmit={submit} aria-label="Restaurant booking demo form">
      <div className="form-intro">
        <p className="eyebrow">YOUR TABLE, YOUR TIME</p>
        <h2>Make it a date.</h2>
        <p>Tell us how you'd like to dine. We'll show a demo confirmation after checking your details.</p>
      </div>

      <fieldset className="form-section">
        <legend><span className="step-number">01</span> The occasion</legend>
        <div className="form-grid">
          <FormField id="date" label="Preferred date" error={errors.date} required>
            <input id="date" name="date" type="date" required min={today} max={maxDate} value={values.date} onChange={change} {...ariaFor('date')} />
          </FormField>
          <FormField id="time" label="Preferred time" error={errors.time} required hint="These are demo time options, not live table availability.">
            <select id="time" name="time" required value={values.time} onChange={change} {...ariaFor('time', true)}>
              <option value="">Select a time</option>
              {TIME_SLOTS.map((slot) => <option key={slot.value} value={slot.value} disabled={values.date ? isPastSlot(values.date, slot.value) : false}>{slot.label}</option>)}
            </select>
          </FormField>
          <FormField id="guests" label="Number of guests" error={errors.guests} required>
            <select id="guests" name="guests" required value={values.guests} onChange={change} {...ariaFor('guests')}>
              {Array.from({ length: 8 }, (_, index) => index + 1).map((count) => <option key={count} value={String(count)}>{count} {count === 1 ? 'guest' : 'guests'}</option>)}
            </select>
          </FormField>
          <FormField id="occasion" label="Occasion" error={errors.occasion}>
            <select id="occasion" name="occasion" value={values.occasion} onChange={change} {...ariaFor('occasion')}>
              {OCCASIONS.map((occasion) => <option key={occasion} value={occasion}>{occasion}</option>)}
            </select>
          </FormField>
        </div>
      </fieldset>

      <fieldset className="form-section">
        <legend><span className="step-number">02</span> Your details</legend>
        <div className="form-grid">
          <FormField id="firstName" label="First name" error={errors.firstName} required>
            <input id="firstName" name="firstName" type="text" autoComplete="given-name" maxLength={60} placeholder="e.g. Sarah" value={values.firstName} onChange={change} required {...ariaFor('firstName')} />
          </FormField>
          <FormField id="lastName" label="Last name" error={errors.lastName} required>
            <input id="lastName" name="lastName" type="text" autoComplete="family-name" maxLength={60} placeholder="e.g. Lim" value={values.lastName} onChange={change} required {...ariaFor('lastName')} />
          </FormField>
          <FormField id="email" label="Email address" error={errors.email} required>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={change} required {...ariaFor('email')} />
          </FormField>
          <FormField id="phone" label="Phone number" error={errors.phone} required>
            <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 123 4567" value={values.phone} onChange={change} required {...ariaFor('phone')} />
          </FormField>
          <div className="full-width">
            <FormField id="requests" label="Special requests (optional)" error={errors.requests} hint="Max 250 characters. Please avoid sharing sensitive information.">
              <textarea id="requests" name="requests" value={values.requests} maxLength={250} placeholder="Dietary needs or seating preferences..." rows={3} onChange={change} {...ariaFor('requests', true)} />
            </FormField>
          </div>
        </div>
      </fieldset>

      <div className="form-action">
        <p className="demo-notice"><span aria-hidden="true">ⓘ</span> Educational prototype. Submitting does not reserve a table or send your information to a server.</p>
        <button className="button button-primary submit-button" type="submit">Review demo booking <span aria-hidden="true">↗</span></button>
      </div>
    </form>
  );
}
