// NAME: SOU YEE ID: 23195706

// Stores mock booking, driver, and route data for StackBlitz testing. This file is used because PHP/MySQL cannot run directly in a normal React StackBlitz project. The data in this file simulates database records for the React app.

// Sample booking records loaded when the application starts.
export const initialBookings = [
  {
    // Unique booking reference number
    booking_ref: 'BRN00001',

    // Customer details
    cname: 'Jordan Yuan',
    phone: '0211234567',

    // Pickup address details
    unumber: '2A',
    snumber: '25',
    stname: 'Queen Street',
    sbname: 'Auckland CBD',

    // Destination suburb
    dsbname: 'Manukau',

    // Pickup date and time are generated using helper functions
    pickup_date: getTodayDate(),
    pickup_time: getTimeWithinNextTwoHours(),

    // New payment method field
    payment_method: 'Card',

    // Booking status and driver assignment details
    status: 'unassigned',
    driver_id: '',
    driver_name: '',
  },
  {
    // Second sample booking record
    booking_ref: 'BRN00002',
    cname: 'Sophie Lee',
    phone: '0229876543',
    unumber: '',
    snumber: '10',
    stname: 'Victoria Street',
    sbname: 'Auckland CBD',
    dsbname: 'Newmarket',
    pickup_date: getTodayDate(),
    pickup_time: getTimeWithinNextTwoHours(60),

    // New payment method field
    payment_method: 'Cash',

    status: 'unassigned',
    driver_id: '',
    driver_name: '',
  },
  {
    // Third sample booking record
    booking_ref: 'BRN00003',
    cname: 'Michael Brown',
    phone: '02011112222',
    unumber: '5',
    snumber: '70',
    stname: 'Great South Road',
    sbname: 'Epsom',
    dsbname: 'Airport',
    pickup_date: getTodayDate(),
    pickup_time: getTimeWithinNextTwoHours(90),

    // New payment method field
    payment_method: 'Online Payment',

    // This booking is already assigned to show how assigned bookings appear
    status: 'assigned',
    driver_id: 'D001',
    driver_name: 'Aroha Smith',
  },
];

// Sample driver records used by the driver page and admin assignment feature.
export const drivers = [
  {
    // Driver ID, name, vehicle, and availability status
    driver_id: 'D001',
    driver_name: 'Aroha Smith',
    vehicle: 'Toyota Prius',
    availability: 'Available',
  },
  {
    driver_id: 'D002',
    driver_name: 'Ben Taylor',
    vehicle: 'Hyundai Ioniq',
    availability: 'Available',
  },
  {
    driver_id: 'D003',
    driver_name: 'Mia Chen',
    vehicle: 'Toyota Camry',
    availability: 'Busy',
  },
];

// Returns today's date in DD/MM/YYYY format.
function getTodayDate() {
  // Create a new Date object for the current date and time.
  const now = new Date();

  // Get the day and make sure it always has two digits.
  const day = String(now.getDate()).padStart(2, '0');

  // Get the month and add 1 because JavaScript months start from 0.
  const month = String(now.getMonth() + 1).padStart(2, '0');

  // Get the current year.
  const year = now.getFullYear();

  // Return the date in DD/MM/YYYY format.
  return `${day}/${month}/${year}`;
}

// Returns a time within the next 2 hours.
// extraMinutes controls how far ahead the generated time should be.
function getTimeWithinNextTwoHours(extraMinutes = 30) {
  // Create a new Date object for the current time.
  const now = new Date();

  // Add the extra minutes to the current time.
  now.setMinutes(now.getMinutes() + extraMinutes);

  // Format hours and minutes as two digits.
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');

  // Return the time in HH:MM format.
  return `${hours}:${minutes}`;
}

// Sample route data used for route/map testing.
export const mockRoutes = [
  {
    // Route information for booking BRN00001
    booking_ref: 'BRN00001',
    pickup: '25 Queen Street, Auckland CBD',
    destination: 'Manukau',
    driverName: 'Not assigned yet',
    distanceKm: 24,
    estimatedMinutes: 30,
    progress: 20,
  },
  {
    // Route information for booking BRN00002
    booking_ref: 'BRN00002',
    pickup: '10 Victoria Street, Auckland CBD',
    destination: 'Newmarket',
    driverName: 'Not assigned yet',
    distanceKm: 5,
    estimatedMinutes: 14,
    progress: 10,
  },
  {
    // Route information for booking BRN00003
    booking_ref: 'BRN00003',
    pickup: '5/70 Great South Road, Epsom',
    destination: 'Airport',
    driverName: 'Aroha Smith',
    distanceKm: 15,
    estimatedMinutes: 22,
    progress: 65,
  },
];
