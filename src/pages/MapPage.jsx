// NAME: SOU YEE ID: 23195706

// Displays route information for a selected customer booking. Users can select a booking reference from a dropdown, then view pickup details, destination, estimated distance, time, fare, status, and driver.

import { useState } from 'react';
import Header from '../components/Header.jsx';

// MapPage receives:
// bookings - the full list of booking records
// latestBooking - the most recently created booking, if available
function MapPage({ bookings, latestBooking }) {
  // Stores the booking reference selected by the user.
  // If there is a latest booking, it is selected by default.
  const [selectedBookingRef, setSelectedBookingRef] = useState(
    latestBooking ? latestBooking.booking_ref : ''
  );

  // Find the booking that matches the selected booking reference.
  // If no booking is selected, use latestBooking if it exists.
  // If neither exists, selectedBooking becomes null.
  const selectedBooking =
    bookings.find((booking) => booking.booking_ref === selectedBookingRef) ||
    latestBooking ||
    null;

  // Returns a simulated route estimate based on pickup suburb and destination suburb.
  // This avoids needing a real map API such as Google Maps.
  function getRouteEstimate(pickupSuburb, destinationSuburb) {
    // If either pickup or destination is missing, return unavailable values.
    if (!pickupSuburb || !destinationSuburb) {
      return {
        distance: 'Not available',
        time: 'Not available',
        fare: 'Not available',
      };
    }

    // Mock route data used for the prototype.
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

    // Create a route key using the pickup and destination suburb.
    const routeKey = `${pickupSuburb}-${destinationSuburb}`;

    // Return a matching route if it exists. Otherwise, return a default route estimate.
    return (
      routes[routeKey] || {
        distance: '18 km',
        time: '25 minutes',
        fare: '$35.00',
      }
    );
  }

  // Updates selectedBookingRef when the user chooses a booking from the dropdown.
  function handleBookingChange(event) {
    setSelectedBookingRef(event.target.value);
  }

  // Get the route estimate for the selected booking.
  // If there is no selected booking, route will be null.
  const route = selectedBooking
    ? getRouteEstimate(selectedBooking.sbname, selectedBooking.dsbname)
    : null;

  return (
    <main className="page">
      {/* Reusable page header */}
      <Header
        title="Map Route Preview"
        subtitle="Select a booking reference to view the route estimate."
      />

      <div className="container">
        {/* Dropdown for selecting a booking */}
        <div className="searchbox">
          <label htmlFor="bookingSelect">Select Booking:</label>

          <select
            id="bookingSelect"
            value={selectedBookingRef}
            onChange={handleBookingChange}
          >
            {/* Default dropdown option */}
            <option value="">Select a booking</option>

            {/* Create one dropdown option for each booking */}
            {bookings.map((booking) => (
              <option key={booking.booking_ref} value={booking.booking_ref}>
                {booking.booking_ref} - {booking.cname}
              </option>
            ))}
          </select>
        </div>

        {/* Display this message if no booking has been selected */}
        {!selectedBooking && (
          <section className="route-map empty-map">
            <h3>No booking selected</h3>
            <p>Please select a booking reference above to view the route.</p>
          </section>
        )}

        {/* Display the route map and booking details when a booking is selected */}
        {selectedBooking && (
          <section className="route-map">
            <h3>Route for Booking {selectedBooking.booking_ref}</h3>

            {/* Simulated map display */}
            <div className="map-box">
              <div className="map-point pickup-point">Pickup</div>
              <div className="route-line"></div>
              <div className="map-point destination-point">Destination</div>
            </div>

            {/* Route and booking details */}
            <div className="route-details">
              <p>
                <strong>Booking Reference:</strong>{' '}
                {selectedBooking.booking_ref}
              </p>

              <p>
                <strong>Customer:</strong> {selectedBooking.cname}
              </p>

              <p>
                <strong>Pickup Address:</strong>{' '}
                {selectedBooking.unumber ? selectedBooking.unumber + '/' : ''}
                {selectedBooking.snumber} {selectedBooking.stname}
              </p>

              <p>
                <strong>Pickup Suburb:</strong>{' '}
                {selectedBooking.sbname || 'N/A'}
              </p>

              <p>
                <strong>Destination Suburb:</strong>{' '}
                {selectedBooking.dsbname || 'N/A'}
              </p>

              <p>
                <strong>Pickup Date:</strong> {selectedBooking.pickup_date}
              </p>

              <p>
                <strong>Pickup Time:</strong> {selectedBooking.pickup_time}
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
                <strong>Status:</strong> {selectedBooking.status}
              </p>

              <p>
                <strong>Driver:</strong>{' '}
                {selectedBooking.driver_id
                  ? selectedBooking.driver_id +
                    ' - ' +
                    selectedBooking.driver_name
                  : 'Not assigned yet'}
              </p>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

// Export MapPage so it can be used in App.jsx.
export default MapPage;
