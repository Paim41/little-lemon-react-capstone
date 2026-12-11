export default function BookingConfirmation({ booking, onNewBooking }) {
  return (
    <section className="confirmation" aria-labelledby="confirmation-heading" role="status">
      <div className="confirmation-icon" aria-hidden="true">✓</div>
      <p className="eyebrow">DEMO REQUEST COMPLETE</p>
      <h2 id="confirmation-heading">You're all set for the demo, {booking.firstName}.</h2>
      <p className="confirmation-note">Your details passed validation. <strong>No table has been reserved and no information was sent to a restaurant.</strong> This is a student demonstration.</p>
      <dl className="confirmation-list">
        <div><dt>Preferred date</dt><dd>{booking.date}</dd></div>
        <div><dt>Preferred time</dt><dd>{booking.timeLabel}</dd></div>
        <div><dt>Guests</dt><dd>{booking.guests}</dd></div>
        <div><dt>Name</dt><dd>{booking.firstName} {booking.lastName}</dd></div>
        <div><dt>Email</dt><dd>{booking.email}</dd></div>
        <div><dt>Occasion</dt><dd>{booking.occasion}</dd></div>
      </dl>
      <button type="button" className="button button-primary" onClick={onNewBooking}>Start a new demo booking</button>
    </section>
  );
}
