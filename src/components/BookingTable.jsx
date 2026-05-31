// NAME: SOU YEE ID: 23195706

// File description:
// Reusable table component for displaying booking records
// and optional driver assignment controls.

import DriverSelector from './DriverSelector.jsx';

function BookingTable({
  bookings,
  selectedDrivers,
  onDriverChange,
  onAssignDriver,
  showAssignControls = false,
}) {
  // If there are no bookings, do not display the table.
  if (bookings.length === 0) {
    return null;
  }

  return (
    <div className="content">
      <table>
        <thead>
          <tr>
            <th>Booking reference number</th>
            <th>Customer name</th>
            <th>Phone</th>
            <th>Pickup suburb</th>
            <th>Destination suburb</th>
            <th>Pickup date and time</th>
            <th>Payment Method</th>
            <th>Payment Status</th>
            <th>Status</th>
            <th>Driver</th>
            {showAssignControls && <th>Assign Driver</th>}
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => {
            // Convert status to lowercase for easier comparison.
            const statusLower = booking.status.toLowerCase();

            // Check whether this booking has already been assigned.
            const isAssigned = statusLower === 'assigned';

            // Choose status colour class.
            const statusClass = isAssigned
              ? 'status-assigned'
              : 'status-unassigned';

            return (
              <tr
                key={booking.booking_ref}
                className={isAssigned ? 'assigned-row' : 'unassigned-row'}
              >
                <td>{booking.booking_ref}</td>
                <td>{booking.cname}</td>
                <td>{booking.phone}</td>
                <td>{booking.sbname || 'N/A'}</td>
                <td>{booking.dsbname || 'N/A'}</td>

                <td>
                  {booking.pickup_date} {booking.pickup_time}
                </td>

                <td>{booking.payment_method || 'N/A'}</td>

                <td className={statusClass}>{booking.status}</td>

                <td>{booking.payment_status || 'N/A'}</td>

                <td>
                  {booking.driver_id
                    ? booking.driver_id + ' - ' + booking.driver_name
                    : 'Not assigned'}
                </td>

                {showAssignControls && (
                  <td className="assign-cell">
                    <DriverSelector
                      selectedDriverId={
                        selectedDrivers[booking.booking_ref] ||
                        booking.driver_id ||
                        ''
                      }
                      onChange={(event) =>
                        onDriverChange(booking.booking_ref, event.target.value)
                      }
                    />

                    <button
                      className={
                        isAssigned ? 'assign-btn assigned-btn' : 'assign-btn'
                      }
                      disabled={isAssigned}
                      onClick={() => onAssignDriver(booking.booking_ref)}
                    >
                      {isAssigned ? 'Assigned' : 'Assign'}
                    </button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default BookingTable;
