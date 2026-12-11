// All dates are handled as LOCAL calendar dates, avoiding UTC off-by-one errors.
export const TIME_SLOTS = [
  { value: '11:30', label: '11:30 AM' },
  { value: '12:30', label: '12:30 PM' },
  { value: '13:30', label: '1:30 PM' },
  { value: '17:30', label: '5:30 PM' },
  { value: '18:30', label: '6:30 PM' },
  { value: '19:30', label: '7:30 PM' },
  { value: '20:30', label: '8:30 PM' },
];

export const OCCASIONS = ['None', 'Birthday', 'Anniversary', 'Other celebration'];

export const INITIAL_FORM = {
  date: '',
  time: '',
  guests: '2',
  occasion: 'None',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  requests: '',
};

export function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseLocalDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(year, month - 1, day);
  if (parsed.getFullYear() !== year || parsed.getMonth() + 1 !== month || parsed.getDate() !== day) {
    return null;
  }
  return parsed;
}

export function isPastSlot(dateValue, timeValue, now = new Date()) {
  const date = parseLocalDate(dateValue);
  if (!date || !/^\d{2}:\d{2}$/.test(timeValue)) return false;
  const [hours, minutes] = timeValue.split(':').map(Number);
  date.setHours(hours, minutes, 0, 0);
  // Leave at least 60 minutes before same-day demo booking requests.
  return date.getTime() < now.getTime() + 60 * 60 * 1000;
}

export function validateReservation(values, now = new Date()) {
  const errors = {};
  const date = parseLocalDate(values.date);
  const today = parseLocalDate(localDateString(now));
  if (!date) {
    errors.date = 'Choose a valid date.';
  } else if (date < today) {
    errors.date = 'Choose today or a future date.';
  } else {
    const maxDate = new Date(today);
    maxDate.setDate(maxDate.getDate() + 90);
    if (date > maxDate) errors.date = 'Choose a date within the next 90 days.';
  }

  const validTime = TIME_SLOTS.some((slot) => slot.value === values.time);
  if (!validTime) {
    errors.time = 'Choose a preferred time.';
  } else if (date && !errors.date && isPastSlot(values.date, values.time, now)) {
    errors.time = 'Choose a time at least one hour from now.';
  }

  const guests = Number(values.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 8) {
    errors.guests = 'Party size must be between 1 and 8 guests.';
  }

  for (const field of ['firstName', 'lastName']) {
    const name = values[field]?.trim() ?? '';
    if (!name) errors[field] = `Enter your ${field === 'firstName' ? 'first' : 'last'} name.`;
    else if (name.length > 60) errors[field] = 'Name must be 60 characters or less.';
  }

  const email = values.email?.trim() ?? '';
  if (!email) errors.email = 'Enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';

  const phone = (values.phone ?? '').trim();
  const digits = phone.replace(/\D/g, '');
  if (!phone) errors.phone = 'Enter your phone number.';
  else if (digits.length < 7 || digits.length > 15 || !/^[+\d\s().-]+$/.test(phone)) {
    errors.phone = 'Enter a valid phone number (7–15 digits).';
  }

  if (!OCCASIONS.includes(values.occasion)) errors.occasion = 'Choose a valid occasion.';
  if ((values.requests ?? '').length > 250) errors.requests = 'Please use 250 characters or fewer.';

  return errors;
}

export function bookingSummary(values) {
  return {
    ...values,
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    requests: values.requests.trim(),
    timeLabel: TIME_SLOTS.find((slot) => slot.value === values.time)?.label || values.time,
  };
}
