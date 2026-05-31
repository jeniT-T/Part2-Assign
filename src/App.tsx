// NAME: SOU YEE ID: 23195706

// Main application component.This component controls page navigation and stores shared booking data that is used by the booking, admin, tracking, and driver pages.

import { useState } from 'react';
import BookingPage from './pages/BookingPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import TrackBookingPage from './pages/TrackBookingPage.jsx';
import DriversPage from './pages/DriversPage.jsx';
import { initialBookings } from './utils/mockData.js';

function App() {
  // Stores the current page being displayed. The default page is the booking page.
  const [currentPage, setCurrentPage] = useState('booking');

  // Stores all booking records. The app starts with sample bookings from mockData.js.
  const [bookings, setBookings] = useState(initialBookings);

  // Stores the most recent booking created by the customer. This can be used if another component needs to access the latest booking.
  const [latestBooking, setLatestBooking] = useState(null);

  // Decides which page component should be displayed based on the value stored in currentPage.
  function renderPage() {
    // Display the customer booking page.
    if (currentPage === 'booking') {
      return (
        <BookingPage
          bookings={bookings}
          setBookings={setBookings}
          setLatestBooking={setLatestBooking}
          setCurrentPage={setCurrentPage}
        />
      );
    }

    // Display the admin page for searching bookings and assigning drivers.
    if (currentPage === 'admin') {
      return <AdminPage bookings={bookings} setBookings={setBookings} />;
    }

    // Display the customer tracking page.
    if (currentPage === 'track') {
      return <TrackBookingPage bookings={bookings} />;
    }

    // Display the driver information page.
    if (currentPage === 'drivers') {
      return <DriversPage />;
    }

    // Default fallback page. If currentPage does not match any page, return to the booking page.
    return (
      <BookingPage
        bookings={bookings}
        setBookings={setBookings}
        setLatestBooking={setLatestBooking}
        setCurrentPage={setCurrentPage}
      />
    );
  }

  return (
    <div>
      {/* Navigation bar used to switch between pages */}
      <nav className="navbar">
        {/* Shows the booking page */}
        <button onClick={() => setCurrentPage('booking')}>Booking</button>

        {/* Shows the admin page */}
        <button onClick={() => setCurrentPage('admin')}>Admin</button>

        {/* Shows the tracking page */}
        <button onClick={() => setCurrentPage('track')}>Track Booking</button>

        {/* Shows the driver service page */}
        <button onClick={() => setCurrentPage('drivers')}>Drivers</button>
      </nav>

      {/* Displays the selected page */}
      {renderPage()}
    </div>
  );
}

export default App;
