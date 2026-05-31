// NAME: SOU YEE ID: 23195706

// Admin page component.Allows staff to search booking records and assign a selected driver
// to an unassigned booking.

import { useState } from 'react';
import Header from '../components/Header.jsx';
import MessageBox from '../components/MessageBox.jsx';
import BookingTable from '../components/BookingTable.jsx';
import { isValidBookingReference } from '../utils/validation.js';
import { searchBookings, assignDriverToBooking } from '../utils/api.js';

// AdminPage receives booking data from App.jsx.
// bookings contains all booking records.
// setBookings updates the shared booking list after assigning a driver.
function AdminPage({ bookings, setBookings }) {
  // Stores the booking reference typed into the search input.
  const [searchValue, setSearchValue] = useState('');

  // Stores the booking records returned from the search.
  const [searchResults, setSearchResults] = useState([]);

  // Stores selected driver IDs for each booking reference.
  // Example: { BRN00001: "D001" }
  const [selectedDrivers, setSelectedDrivers] = useState({});

  // Stores the message shown to the admin.
  const [message, setMessage] = useState('');

  // Stores the message type, such as "success" or "error".
  // This is used by MessageBox to apply the correct style.
  const [messageType, setMessageType] = useState('');

  // Displays an error message.
  function showError(messageText) {
    setMessage(messageText);
    setMessageType('error');
  }

  // Displays a success message.
  function showSuccess(messageText) {
    setMessage(messageText);
    setMessageType('success');
  }

  // Handles the Search Booking button click.
  function handleSearch() {
    // Remove extra spaces from the search input.
    const trimmedSearch = searchValue.trim();

    // Clear previous messages before a new search.
    setMessage('');
    setMessageType('');

    // If the admin enters a booking reference, validate the format first.
    // Correct format example: BRN00001.
    if (trimmedSearch !== '' && !isValidBookingReference(trimmedSearch)) {
      setSearchResults([]);
      showError(
        'Invalid booking reference number format. Please use the format BRN00001.'
      );
      return;
    }

    // Search for matching bookings using the helper function from api.js.
    // If the search box is empty, it returns upcoming bookings.
    const results = searchBookings(bookings, trimmedSearch);

    // Store the results so they can be displayed in the BookingTable.
    setSearchResults(results);

    // Show a message if no bookings were found.
    if (results.length === 0) {
      showError('No booking records found.');
    }
  }

  // Handles changes in the driver dropdown.
  // It saves the selected driver ID for the matching booking reference.
  function handleDriverChange(bookingRef, driverId) {
    setSelectedDrivers((previousDrivers) => ({
      ...previousDrivers,
      [bookingRef]: driverId,
    }));
  }

  // Handles the Assign button click.
  function handleAssignDriver(bookingRef) {
    // Get the selected driver ID for this booking.
    const selectedDriverId = selectedDrivers[bookingRef] || '';

    // Attempt to assign the selected driver to the booking.
    const result = assignDriverToBooking(
      bookings,
      bookingRef,
      selectedDriverId
    );

    if (result.success) {
      // Update the main booking list with the assigned driver details.
      setBookings(result.updatedBookings);

      // Refresh the displayed search results so the updated status appears.
      setSearchResults(
        searchBookings(result.updatedBookings, searchValue.trim())
      );

      // Show confirmation message.
      showSuccess(result.message);
    } else {
      // Show error message if assignment failed.
      showError(result.message);
    }
  }

  return (
    <main className="page">
      {/* Reusable page header */}
      <Header
        title="Admin Panel"
        subtitle="Search bookings and assign drivers to pickup requests."
      />

      <div className="container">
        {/* Instructions for the admin user */}
        <p className="intro">
          Enter a booking reference number, or leave the field empty to view
          unassigned bookings within the next 2 hours.
        </p>

        {/* Search area for entering a booking reference number */}
        <div className="searchbox">
          <label htmlFor="bsearch">Booking Reference Number:</label>

          <input
            type="text"
            id="bsearch"
            name="bsearch"
            value={searchValue}
            // Convert the input to uppercase while typing.
            onChange={(event) =>
              setSearchValue(event.target.value.toUpperCase())
            }
            placeholder="Example: BRN00001"
          />

          {/* Search button */}
          <input
            type="button"
            name="sbutton"
            value="Search Booking"
            onClick={handleSearch}
          />
        </div>

        {/* Displays success or error messages */}
        <MessageBox message={message} type={messageType} />

        {/* 
          Displays the search results in a table.
          showAssignControls enables the driver dropdown and assign button.
        */}
        <BookingTable
          bookings={searchResults}
          selectedDrivers={selectedDrivers}
          onDriverChange={handleDriverChange}
          onAssignDriver={handleAssignDriver}
          showAssignControls={true}
        />
      </div>
    </main>
  );
}

// Export AdminPage so it can be used in App.jsx.
export default AdminPage;
