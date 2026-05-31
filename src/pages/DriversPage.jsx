// NAME: SOU YEE ID:23195706

// Driver information page.This page displays available and busy drivers used by the admin assignment feature.

import Header from '../components/Header.jsx';
import { getDrivers } from '../utils/api.js';

// DriversPage displays all driver information in card format.
function DriversPage() {
  // Get the list of drivers from the mock API function in api.js.
  const drivers = getDrivers();

  return (
    <main className="page">
      {/* Reusable header component for the page title and subtitle */}
      <Header
        title="Driver Service"
        subtitle="View sample driver information for assigning bookings."
      />

      <div className="container">
        {/* Grid layout used to display each driver as a card */}
        <div className="driver-grid">
          {/* Loop through each driver and create one driver card */}
          {drivers.map((driver) => (
            <div key={driver.driver_id} className="driver-card">
              {/* Display the driver ID and driver name */}
              <h3>
                {driver.driver_id} - {driver.driver_name}
              </h3>

              {/* Display the vehicle used by the driver */}
              <p>
                <strong>Vehicle:</strong> {driver.vehicle}
              </p>

              {/* Display whether the driver is available or busy */}
              <p>
                <strong>Availability:</strong> {driver.availability}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

// Export DriversPage so it can be imported and displayed in App.jsx.
export default DriversPage;
