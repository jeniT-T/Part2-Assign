// NAME: SOU YEE ID: 23195706

// Customer tracking page. This page allows customers to search for their booking using a booking reference number and view the booking status, pickup/destination details, and assigned driver information.

import { useState } from 'react';
import Header from '../components/Header.jsx';
import MessageBox from '../components/MessageBox.jsx';
import { isValidBookingReference } from '../utils/validation.js';
import { trackBooking } from '../utils/api.js';

// TrackBookingPage receives the bookings list from App.jsx.
// This allows the page to search through all booking records.
function TrackBookingPage({ bookings }) {
  // Stores the booking reference entered by the customer.
  const [bookingRef, setBookingRef] = useState('');

  // Stores the booking record found after searching.
  // It is null when no booking has been selected or found.
  const [booking, setBooking] = useState(null);

  // Stores success or error messages shown to the user.
  const [message, setMessage] = useState('');

  // Stores the message type so MessageBox can apply the correct styling.
  const [messageType, setMessageType] = useState('');

  // Handles the Track Booking button click.
  function handleTrackBooking() {
    // Remove spaces and convert the booking reference to uppercase.
    const trimmedReference = bookingRef.trim().toUpperCase();

    // Clear previous messages and search results before running a new search.
    setMessage('');
    setMessageType('');
    setBooking(null);

    // Check that the booking reference follows the correct format, such as BRN00001.
    if (!isValidBookingReference(trimmedReference)) {
      setMessage(
        'Invalid booking reference number format. Please use the format BRN00001.'
      );
      setMessageType('error');
      return;
    }

    // Search for the booking using the helper function from api.js.
    const foundBooking = trackBooking(bookings, trimmedReference);

    // If no booking is found, show an error message.
    if (!foundBooking) {
      setMessage('No booking was found for this reference number.');
      setMessageType('error');
      return;
    }

    // If the booking is found, store it and show a success message.
    setBooking(foundBooking);
    setMessage('Booking found successfully.');
    setMessageType('success');
  }

  return (
    <main className="page">
      {/* Reusable page header */}
      <Header
        title="Track Booking"
        subtitle="Enter your booking reference number to check your taxi request status."
      />

      <div className="container">
        {/* Search box for entering a booking reference number */}
        <div className="searchbox">
          <label htmlFor="trackReference">Booking Reference Number:</label>

          <input
            type="text"
            id="trackReference"
            value={bookingRef}
            // Convert the input to uppercase while the user types.
            onChange={(event) =>
              setBookingRef(event.target.value.toUpperCase())
            }
            placeholder="Example: BRN00001"
          />

          {/* Button used to search for the booking */}
          <input
            type="button"
            value="Track Booking"
            onClick={handleTrackBooking}
          />
        </div>

        {/* Displays success or error messages */}
        <MessageBox message={message} type={messageType} />

        {/* Display booking details only after a booking has been found */}
        {booking && (
          <div className="status-card">
            <h3>Booking Status</h3>

            {/* Booking reference number */}
            <p>
              <strong>Reference:</strong> {booking.booking_ref}
            </p>

            {/* Customer name */}
            <p>
              <strong>Customer:</strong> {booking.cname}
            </p>

            {/* Pickup suburb. If it is missing, display N/A */}
            <p>
              <strong>Pickup:</strong> {booking.sbname || 'N/A'}
            </p>

            {/* Destination suburb. If it is missing, display N/A */}
            <p>
              <strong>Destination:</strong> {booking.dsbname || 'N/A'}
            </p>

            {/* Pickup date and time */}
            <p>
              <strong>Date and Time:</strong> {booking.pickup_date}{' '}
              {booking.pickup_time}
            </p>
            {/*Payment method*/}
            <p>
              <strong>Payment Method:</strong> {booking.payment_method || 'N/A'}
            </p>

            {/* Booking status, such as assigned or unassigned */}
            <p>
              <strong>Status:</strong> {booking.status}
            </p>

            {/* Display assigned driver details, or show Not assigned yet */}
            <p>
              <strong>Driver:</strong>{' '}
              {booking.driver_id
                ? booking.driver_id + ' - ' + booking.driver_name
                : 'Not assigned yet'}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

// Export TrackBookingPage so it can be used in App.jsx.
export default TrackBookingPage;
