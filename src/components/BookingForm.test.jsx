import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from './BookingForm.jsx';
import { localDateString } from '../utils/reservations.js';

afterEach(() => cleanup());

function futureDate() {
  const date = new Date();
  date.setDate(date.getDate() + 5);
  return localDateString(date);
}

describe('BookingForm', () => {
  it('shows required accessible fields and the demo disclaimer', () => {
    render(<BookingForm />);
    expect(screen.getByRole('form', { name: /restaurant booking demo form/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/preferred date/i)).toBeRequired();
    expect(screen.getByLabelText(/email address/i)).toBeRequired();
    expect(screen.getByText(/does not reserve a table/i)).toBeInTheDocument();
  });

  it('shows helpful messages on empty submission', async () => {
    const user = userEvent.setup();
    render(<BookingForm />);
    await user.click(screen.getByRole('button', { name: /review demo booking/i }));
    expect(screen.getByText(/choose a valid date/i)).toBeInTheDocument();
    expect(screen.getByText(/enter your first name/i)).toBeInTheDocument();
    expect(screen.getByText(/enter your email address/i)).toBeInTheDocument();
  });

  it('renders a transparent demo confirmation for a valid submission', async () => {
    const user = userEvent.setup();
    render(<BookingForm />);
    fireEvent.change(screen.getByLabelText(/preferred date/i), { target: { value: futureDate() } });
    await user.selectOptions(screen.getByLabelText(/preferred time/i), '18:30');
    await user.type(screen.getByLabelText(/first name/i), 'Jo');
    await user.type(screen.getByLabelText(/last name/i), 'Lim');
    await user.type(screen.getByLabelText(/email address/i), 'jo@example.com');
    await user.type(screen.getByLabelText(/phone number/i), '5551234567');
    await user.click(screen.getByRole('button', { name: /review demo booking/i }));
    expect(screen.getByRole('heading', { name: /you're all set for the demo, jo/i })).toBeInTheDocument();
    expect(screen.getByText(/no table has been reserved/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /start a new demo booking/i }));
    expect(screen.getByRole('button', { name: /review demo booking/i })).toBeInTheDocument();
  });
});
