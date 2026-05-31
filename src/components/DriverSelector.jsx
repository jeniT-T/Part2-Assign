// NAME: SOU YEE ID: 23195706

//Reusable dropdown component for selecting an available driver. This component is used by the admin booking table when assigning drivers.

//Import the getDrivers function from api.js.
// This function returns the list of sample drivers.
import { getDrivers } from '../utils/api.js';

// DriverSelector receives:
// selectedDriverId - the currently selected driver ID
// onChange - the function that runs when the admin selects a different driver
function DriverSelector({ selectedDriverId, onChange }) {
  // Get the list of drivers from the mock API function
  const drivers = getDrivers();

  return (
    <select
      value={selectedDriverId}
      onChange={onChange}
      className="driver-select"
    >
      {/* Default option shown before a driver is selected */}
      <option value="">Select driver</option>

      {/* Loop through each driver and create one dropdown option for each driver */}
      {drivers.map((driver) => (
        <option
          key={driver.driver_id}
          value={driver.driver_id}
          // Disable drivers that are not available, so they cannot be selected
          disabled={driver.availability !== 'Available'}
        >
          {/* Display driver ID, driver name, and availability status */}
          {driver.driver_id} - {driver.driver_name} ({driver.availability})
        </option>
      ))}
    </select>
  );
}

// Export the component so it can be used in BookingTable.jsx
export default DriverSelector;
