// NAME:SOU YEE ID:23195706

// File description:
// Customer booking page.
// This page allows customers to submit a taxi booking request,
// select a payment method, receive a booking reference number,
// and preview a simulated route map based on the destination suburb entered.

import { useState } from 'react';
import Header from '../components/Header.jsx';
import MessageBox from '../components/MessageBox.jsx';
import FormField from '../components/FormField.jsx';
import { getCurrentDateAndTime } from '../utils/dateUtils.js';
import {
  isValidPhoneNumber,
  isValidDateFormat,
  isValidFutureDateTime,
} from '../utils/validation.js';
import { createBooking } from '../utils/api.js';

// BookingPage receives shared booking data from App.jsx.
function BookingPage({ bookings, setBookings, setLatestBooking }) {
  // Get current date/time for default pickup values.
  const currentDateTime = getCurrentDateAndTime();

  // Store all form input values in one object.
  const [formData, setFormData] = useState({
    cname: '',
    phone: '',
    unumber: '',
    snumber: '',
    stname: '',
    sbname: '',
    dsbname: '',
    pickup_date: currentDateTime.date,
    pickup_time: currentDateTime.time,

    // New payment method field.
    // The user must choose Cash, Card, or Online Payment.
    payment_method: '',
  });

  // Stores success or error message text.
  const [message, setMessage] = useState('');

  // Stores message type so MessageBox can style it correctly.
  const [messageType, setMessageType] = useState('');

  // Updates the correct form field when the user types or selects an option.
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  // Shows an error message.
  function showError(messageText) {
    setMessage(messageText);
    setMessageType('error');
  }

  // Shows a success message.
  function showSuccess(messageText) {
    setMessage(messageText);
    setMessageType('success');
  }

  // Validates the booking form before creating a booking.
  function validateForm() {
    const missingFields = [];

    // Required fields.
    if (formData.cname.trim() === '') missingFields.push('Customer Name');
    if (formData.phone.trim() === '') missingFields.push('Phone Number');
    if (formData.snumber.trim() === '') missingFields.push('Street Number');
    if (formData.stname.trim() === '') missingFields.push('Street Name');
    if (formData.pickup_date.trim() === '') missingFields.push('Pick-up Date');
    if (formData.pickup_time.trim() === '') missingFields.push('Pick-up Time');

    // New required payment method validation.
    if (formData.payment_method.trim() === '') {
      missingFields.push('Payment Method');
    }

    // Show all missing fields at once.
    if (missingFields.length > 0) {
      showError(
        'Please enter the following required field(s):\n' +
          missingFields.join('\n')
      );
      return false;
    }

    // Validate phone number.
    if (!isValidPhoneNumber(formData.phone.trim())) {
      showError(
        'Phone number must contain only numbers and be 10 to 12 digits long.'
      );
      return false;
    }

    // Validate date format.
    if (!isValidDateFormat(formData.pickup_date.trim())) {
      showError('Pick-up date must be in DD/MM/YYYY format.');
      return false;
    }

    // Validate that pickup date/time is not in the past.
    if (
      !isValidFutureDateTime(
        formData.pickup_date.trim(),
        formData.pickup_time.trim()
      )
    ) {
      showError(
        'Pick-up date and time must not be earlier than the current date and time.'
      );
      return false;
    }

    return true;
  }

  // Returns a simulated route estimate based on pickup and destination suburbs.
  function getRouteEstimate(pickupSuburb, destinationSuburb) {
    const pickup = pickupSuburb.trim();
    const destination = destinationSuburb.trim();

    // Do not show route details if no destination has been entered.
    if (destination === '') {
      return null;
    }

    // Sample route estimates for the prototype.
    const routes = {
      'Auckland CBD-Manukau': {
        distance: '24 km',
        time: '30 minutes',
        fare: '$45.00',
      },
      'Auckland CBD-Newmarket': {
        distance: '5 km',
        time: '14 minutes',
        fare: '$18.00',
      },
      'Auckland CBD-Papakura': {
        distance: '33 km',
        time: '42 minutes',
        fare: '$58.00',
      },
      'Epsom-Airport': {
        distance: '15 km',
        time: '22 minutes',
        fare: '$35.00',
      },
      'Manukau-Airport': {
        distance: '9 km',
        time: '15 minutes',
        fare: '$25.00',
      },
      'Manukau-Auckland CBD': {
        distance: '24 km',
        time: '30 minutes',
        fare: '$45.00',
      },
      'Papakura-Auckland CBD': {
        distance: '33 km',
        time: '42 minutes',
        fare: '$58.00',
      },
    };

    // Build a key using pickup and destination suburb.
    const routeKey = `${pickup}-${destination}`;

    // Return matching estimate or default estimate.
    return (
      routes[routeKey] || {
        distance: '18 km',
        time: '25 minutes',
        fare: '$35.00',
      }
    );
  }

  // Builds a readable pickup address from the form fields.
  function getPickupAddress() {
    const unit = formData.unumber.trim();
    const streetNumber = formData.snumber.trim();
    const streetName = formData.stname.trim();
    const suburb = formData.sbname.trim();

    let address = '';

    if (unit !== '') {
      address += unit + '/';
    }

    address += streetNumber + ' ' + streetName;

    if (suburb !== '') {
      address += ', ' + suburb;
    }

    return address.trim();
  }

  // Handles booking form submission.
  function handleSubmit(event) {
    event.preventDefault();

    // Clear previous messages.
    setMessage('');
    setMessageType('');

    // Stop if form is invalid.
    if (!validateForm()) {
      return;
    }

    // Create new booking object.
    const newBooking = createBooking(bookings, {
      cname: formData.cname.trim(),
      phone: formData.phone.trim(),
      unumber: formData.unumber.trim(),
      snumber: formData.snumber.trim(),
      stname: formData.stname.trim(),
      sbname: formData.sbname.trim(),
      dsbname: formData.dsbname.trim(),
      pickup_date: formData.pickup_date.trim(),
      pickup_time: formData.pickup_time.trim(),

      // Save selected payment method into the booking record.
      payment_method: formData.payment_method.trim(),
    });

    // Add new booking to shared booking list.
    setBookings([...bookings, newBooking]);

    // Store latest booking if App.jsx provides the function.
    if (setLatestBooking) {
      setLatestBooking(newBooking);
    }

    // Show confirmation message including payment method.
    showSuccess(
      'Thank you for your booking!\n' +
        'Booking reference number: ' +
        newBooking.booking_ref +
        '\n' +
        'Pickup time: ' +
        newBooking.pickup_time +
        '\n' +
        'Pickup date: ' +
        newBooking.pickup_date +
        '\n' +
        'Payment method: ' +
        newBooking.payment_method
    );

    // Reset form after successful booking.
    setFormData({
      cname: '',
      phone: '',
      unumber: '',
      snumber: '',
      stname: '',
      sbname: '',
      dsbname: '',
      pickup_date: currentDateTime.date,
      pickup_time: currentDateTime.time,
      payment_method: '',
    });
  }

  // Generate route estimate while user fills in pickup/destination.
  const route = getRouteEstimate(formData.sbname, formData.dsbname);

  // Only show route preview once destination suburb has been entered.
  const shouldShowMap = formData.dsbname.trim() !== '';

  return (
    <main className="page">
      <Header
        title="BOOKING"
        subtitle="Please fill in the form below to book your cab."
      />

      <div className="container">
        <MessageBox message={message} type={messageType} />

        <form className="formgrid" onSubmit={handleSubmit}>
          <FormField
            label="Customer Name:"
            id="cname"
            name="cname"
            value={formData.cname}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <FormField
            label="Phone Number:"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="E.g. 0211234567"
            required
          />

          <FormField
            label="Unit Number:"
            id="unumber"
            name="unumber"
            value={formData.unumber}
            onChange={handleChange}
            placeholder="Optional"
          />

          <FormField
            label="Street Number:"
            id="snumber"
            name="snumber"
            value={formData.snumber}
            onChange={handleChange}
            placeholder="E.g. 25"
            required
          />

          <FormField
            label="Street Name:"
            id="stname"
            name="stname"
            value={formData.stname}
            onChange={handleChange}
            placeholder="E.g. Queen Street"
            required
          />

          <FormField
            label="Pickup Suburb:"
            id="sbname"
            name="sbname"
            value={formData.sbname}
            onChange={handleChange}
            placeholder="E.g. Auckland CBD"
          />

          <FormField
            label="Destination Suburb:"
            id="dsbname"
            name="dsbname"
            value={formData.dsbname}
            onChange={handleChange}
            placeholder="E.g. Manukau"
          />

          <FormField
            label="Pick-up Date:"
            id="pickup_date"
            name="pickup_date"
            value={formData.pickup_date}
            onChange={handleChange}
            placeholder="DD/MM/YYYY"
            required
          />

          <FormField
            label="Pick-up Time:"
            id="pickup_time"
            name="pickup_time"
            type="time"
            value={formData.pickup_time}
            onChange={handleChange}
            required
          />

          {/* Payment method dropdown */}
          <div className="formgroup">
            <label htmlFor="payment_method">Payment Method: *</label>

            <select
              id="payment_method"
              name="payment_method"
              value={formData.payment_method}
              onChange={handleChange}
            >
              <option value="">Select payment method</option>
              <option value="Cash">Cash</option>
              <option value="Card">Card</option>
              <option value="Online Payment">Online Payment</option>
            </select>
          </div>

          <button type="submit" className="submit-btn">
            Book Taxi
          </button>
        </form>

        {/* Route preview only appears after destination is entered */}
        {shouldShowMap && (
          <section className="route-map">
            <h3>Route Preview</h3>

            <div className="map-box">
              <div className="map-point pickup-point">Pickup</div>
              <div className="route-line"></div>
              <div className="map-point destination-point">Destination</div>
            </div>

            <div className="route-details">
              <p>
                <strong>Pickup:</strong>{' '}
                {getPickupAddress() || 'Enter pickup address'}
              </p>

              <p>
                <strong>Destination:</strong> {formData.dsbname}
              </p>

              <p>
                <strong>Estimated Distance:</strong> {route.distance}
              </p>

              <p>
                <strong>Estimated Time:</strong> {route.time}
              </p>

              <p>
                <strong>Estimated Fare:</strong> {route.fare}
              </p>

              <p>
                <strong>Pickup Date and Time:</strong> {formData.pickup_date}{' '}
                {formData.pickup_time}
              </p>

              <p>
                <strong>Payment Method:</strong>{' '}
                {formData.payment_method || 'Not selected yet'}
              </p>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default BookingPage;
