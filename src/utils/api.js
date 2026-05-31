// NAME: SOU YEE ID: 21395706

// Provides API-like functions for the React app. In StackBlitz, these functions use local mock data instead of PHP/MySQL.
// This file acts like a simple service layer for booking, driver, tracking,and route-related functions.

// Import helper function used to check if a booking is within the next 2 hours.
import { isWithinNextTwoHours } from './dateUtils.js';

// Import mock driver and route data.
import { drivers, mockRoutes } from './mockData.js';

// Creates a new booking record using the current bookings list and the new booking data entered by the customer.
export function createBooking(bookings, newBookingData) {
  // Generate the next booking number based on how many bookings already exist.
  const nextNumber = bookings.length + 1;

  // Create a booking reference in the format BRN00001.
  const bookingReference = 'BRN' + String(nextNumber).padStart(5, '0');

  // Create the new booking object.
  // The spread operator copies all form data into the booking.
  const newBooking = {
    booking_ref: bookingReference,
    ...newBookingData,
    status: 'unassigned',
    driver_id: '',
    driver_name: '',
  };

  // Return the completed booking object.
  return newBooking;
}

// Searches booking records for the admin page.
// If a booking reference is entered, it searches for that specific booking.
// If the search box is empty, it shows all bookings.
// Unassigned bookings appear first, and assigned bookings move to the bottom.
export function searchBookings(bookings, searchValue) {
  const trimmedSearch = searchValue.trim();

  // If the admin searches a specific booking reference, return that booking only.
  if (trimmedSearch !== '') {
    return bookings.filter((booking) => booking.booking_ref === trimmedSearch);
  }

  // Separate unassigned bookings so they appear first.
  const unassignedBookings = bookings.filter((booking) => {
    return booking.status.toLowerCase() === 'unassigned';
  });

  // Separate assigned bookings so they move to the bottom.
  const assignedBookings = bookings.filter((booking) => {
    return booking.status.toLowerCase() === 'assigned';
  });

  // Return unassigned bookings first, then assigned bookings.
  return [...unassignedBookings, ...assignedBookings];
}

// Assigns a selected driver to a booking. bookings is the full booking list.
// bookingRef is the booking reference to update. driverId is the selected driver from the dropdown.
export function assignDriverToBooking(bookings, bookingRef, driverId) {
  // Find the selected driver from the mock driver list.
  const selectedDriver = drivers.find(
    (driver) => driver.driver_id === driverId
  );

  // If no valid driver is selected, return an error result.
  if (!selectedDriver) {
    return {
      success: false,
      message: 'Please select a valid driver.',
      updatedBookings: bookings,
    };
  }

  // Create a new booking list where the matching booking is updated.
  const updatedBookings = bookings.map((booking) => {
    // Find the booking that matches the selected booking reference.
    if (booking.booking_ref === bookingRef) {
      // Return the updated booking with assigned driver details.
      return {
        ...booking,
        status: 'assigned',
        driver_id: selectedDriver.driver_id,
        driver_name: selectedDriver.driver_name,
      };
    }

    // Return all other bookings unchanged.
    return booking;
  });

  // Return a success result with the updated booking list.
  return {
    success: true,
    message:
      'Booking reference number ' +
      bookingRef +
      ' has been assigned to driver ' +
      selectedDriver.driver_id +
      ' - ' +
      selectedDriver.driver_name +
      '.',
    updatedBookings: updatedBookings,
  };
}

// Searches for a customer booking by booking reference.
export function trackBooking(bookings, bookingRef) {
  // Return the matching booking if found.
  // If no booking is found, return null.
  return bookings.find((booking) => booking.booking_ref === bookingRef) || null;
}

// Returns the mock driver list.
export function getDrivers() {
  return drivers;
}

// Simulates a route request using a booking reference.
export async function getRouteRequest(bookingRef) {
  // Search for route information matching the booking reference.
  const route = mockRoutes.find((item) => item.booking_ref === bookingRef);

  // If no route information is found, return an error result.
  if (!route) {
    return {
      success: false,
      message: 'No route information was found for this booking reference.',
    };
  }

  // If route information is found, return it successfully.
  return {
    success: true,
    route: route,
  };
}
