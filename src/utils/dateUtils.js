// NAME: SOU YEE ID: 23195706

// Contains date and time helper functions.These functions are used to set default booking date/time values and to check whether a booking is within the next 2 hours.

// Gets the current date and time from the user's system.
export function getCurrentDateAndTime() {
  // Create a Date object for the current date and time.
  const now = new Date();

  // Get the current day and make sure it always has 2 digits.
  const day = String(now.getDate()).padStart(2, '0');

  // Get the current month.
  const month = String(now.getMonth() + 1).padStart(2, '0');

  // Get the current year.
  const year = now.getFullYear();

  // Get the current hour and make sure it has 2 digits.
  const hours = String(now.getHours()).padStart(2, '0');

  // Get the current minutes and make sure it has 2 digits.
  const minutes = String(now.getMinutes()).padStart(2, '0');

  // Return the date and time in the format used by the booking form.
  return {
    date: `${day}/${month}/${year}`,
    time: `${hours}:${minutes}`,
  };
}

// Checks whether a booking date and time is within the next 2 hours.
// This is used by the admin page to show upcoming booking requests.
export function isWithinNextTwoHours(dateValue, timeValue) {
  // Split the date string into day, month, and year.
  const dateParts = dateValue.split('/');

  // Split the time string into hour and minute.
  const timeParts = timeValue.split(':');

  // If the date or time format is incorrect, return false.
  if (dateParts.length !== 3 || timeParts.length !== 2) {
    return false;
  }

  // Convert the date values from strings into numbers.
  const day = parseInt(dateParts[0], 10);

  // Subtract 1 from the month because JavaScript months start at 0.
  const month = parseInt(dateParts[1], 10) - 1;

  const year = parseInt(dateParts[2], 10);

  // Convert the time values from strings into numbers.
  const hour = parseInt(timeParts[0], 10);
  const minute = parseInt(timeParts[1], 10);

  // Create a Date object for the booking pickup date and time.
  const pickupDateTime = new Date(year, month, day, hour, minute);

  // Get the current date and time.
  const now = new Date();

  // Create a Date object representing 2 hours from now.
  const twoHoursLater = new Date(now.getTime() + 2 * 60 * 60 * 1000);

  // Return true only if the booking is from now until 2 hours later.
  return pickupDateTime >= now && pickupDateTime <= twoHoursLater;
}
