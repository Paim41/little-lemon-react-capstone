import { describe, expect, it } from 'vitest';
import {
  INITIAL_FORM, isPastSlot, localDateString, parseLocalDate, validateReservation,
} from './reservations.js';

const NOW = new Date(2026, 11, 2, 10, 0, 0);
const valid = {
  ...INITIAL_FORM,
  date: '2026-12-05',
  time: '18:30',
  guests: '3',
  firstName: 'Jo',
  lastName: 'Lim',
  email: 'jo@example.com',
  phone: '+1 555 123 4567',
};

describe('reservation validation', () => {
  it('accepts well-formed future booking preferences', () => {
    expect(validateReservation(valid, NOW)).toEqual({});
  });
  it('requires fields and rejects invalid emails', () => {
    const errors = validateReservation({ ...INITIAL_FORM, date: '2026-12-05', time: '18:30', email: 'bad' }, NOW);
    expect(errors.firstName).toBeDefined();
    expect(errors.lastName).toBeDefined();
    expect(errors.email).toMatch(/valid/i);
    expect(errors.phone).toBeDefined();
  });
  it('rejects past dates and invalid calendar dates', () => {
    expect(validateReservation({ ...valid, date: '2026-12-01' }, NOW).date).toBeDefined();
    expect(parseLocalDate('2026-02-31')).toBeNull();
  });
  it('rejects too-large parties, and unsupported time values', () => {
    const errors = validateReservation({ ...valid, guests: '12', time: '04:00' }, NOW);
    expect(errors.guests).toBeDefined();
    expect(errors.time).toBeDefined();
  });
  it('rejects same-day times less than an hour away', () => {
    expect(isPastSlot('2026-12-02', '11:30', new Date(2026, 11, 2, 11, 0))).toBe(true);
    expect(validateReservation({ ...valid, date: '2026-12-02', time: '11:30' }, new Date(2026, 11, 2, 11, 0)).time).toBeDefined();
  });
  it('returns a local calendar date rather than a UTC date', () => {
    expect(localDateString(new Date(2026, 11, 2))).toBe('2026-12-02');
  });
});
