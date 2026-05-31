// NAME: SOU YEE ID: 23195706

// Contains validation helper functions used by the booking, admin, and tracking pages. These functions check booking reference format, phone number format, date format, and whether the selected pickup date/time is in the future.

// Checks whether the booking reference follows the required format. Expected format: BRN followed by exactly 5 numbers, such as BRN00001.
export function isValidBookingReference(reference) {
  // Regular expression explanation:
  // ^ means the start of the text
  // BRN means the text must start with BRN
  // [0-9]{5} means exactly 5 digits
  // $ means the end of the text
  const referencePattern = /^BRN[0-9]{5}$/;

  // Returns true if the reference matches the required format.
  return referencePattern.test(reference);
}

// Checks whether the phone number is valid. The phone number must contain only numbers and must be 10 to 12 digits long.
export function isValidPhoneNumber(phone) {
  // Regular expression checks for only digits with a length from 10 to 12.
  const phonePattern = /^[0-9]{10,12}$/;

  // Returns true if the phone number matches the required format.
  return phonePattern.test(phone);
}

// Checks whether the date value follows the DD/MM/YYYY format.
export function isValidDateFormat(dateValue) {
  // Regular expression checks for 2 digits, slash, 2 digits, slash, 4 digits.
  const datePattern = /^([0-9]{2})\/([0-9]{2})\/([0-9]{4})$/;

  // If the date does not match the required format, return false.
  if (!datePattern.test(dateValue)) {
    return false;
  }

  // Split the date into day, month, and year.
  const parts = dateValue.split('/');

  // Convert day, month, and year from strings into numbers.
  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10);
  const year = parseInt(parts[2], 10);

  // Check that the day, month, and year are within a reasonable range.
  return day >= 1 && day <= 31 && month >= 1 && month <= 12 && year >= 2020;
}

// Checks whether the selected pickup date and time is not in the past.
export function isValidFutureDateTime(dateValue, timeValue) {
  // Split the date into day, month, and year.
  const dateParts = dateValue.split('/');

  // Split the time into hour and minute.
  const timeParts = timeValue.split(':');

  // If the date or time format is incorrect, return false.
  if (dateParts.length !== 3 || timeParts.length !== 2) {
    return false;
  }

  // Convert date values from strings into numbers.
  const day = parseInt(dateParts[0], 10);

  // JavaScript months start from 0, so subtract 1 from the month.
  const month = parseInt(dateParts[1], 10) - 1;

  const year = parseInt(dateParts[2], 10);

  // Convert time values from strings into numbers.
  const hour = parseInt(timeParts[0], 10);
  const minute = parseInt(timeParts[1], 10);

  // Create a Date object for the selected pickup date and time.
  const pickupDateTime = new Date(year, month, day, hour, minute);

  // Create a Date object for the current date and time.
  const currentDateTime = new Date();

  // Return true only if the pickup date/time is now or in the future.
  return pickupDateTime >= currentDateTime;
}
