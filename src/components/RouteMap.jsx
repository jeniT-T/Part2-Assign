// NAME: SOU YEE ID: 23195706

// Interactive simulated route map component.It displays pickup, taxi, and destination markers, a route progress bar, and route details without requiring a paid map API.

import { useState } from 'react';

// RouteMap receives a route object from the parent component. The route object should include booking reference, pickup, destination,driver name, distance, estimated time, and progress.
function RouteMap({ route }) {
  // Stores which map marker the user has clicked. The value can be "pickup", "destination", "taxi", or null.
  const [selectedMarker, setSelectedMarker] = useState(null);

  // Stores the simulated taxi progress along the route.The starting value comes from the route data.
  const [progress, setProgress] = useState(route.progress);

  // This function decides what information to display in the side panel based on the marker selected by the user.
  function renderMarkerDetails() {
    // If the pickup marker is selected, show pickup details.
    if (selectedMarker === 'pickup') {
      return (
        <div className="map-info-card">
          <h3>Pickup Point</h3>
          <p>{route.pickup}</p>
        </div>
      );
    }

    // If the destination marker is selected, show destination details.
    if (selectedMarker === 'destination') {
      return (
        <div className="map-info-card">
          <h3>Destination</h3>
          <p>{route.destination}</p>
        </div>
      );
    }

    // If the taxi marker is selected, show current taxi/driver information.
    if (selectedMarker === 'taxi') {
      return (
        <div className="map-info-card">
          <h3>Taxi Location</h3>
          <p>{route.driverName} is currently on the route.</p>
        </div>
      );
    }

    // Default message shown before the user clicks a marker.
    return (
      <div className="map-info-card">
        <h3>Route Interaction</h3>
        <p>Click the pickup, taxi, or destination marker to view details.</p>
      </div>
    );
  }

  return (
    <section className="route-map-section">
      {/* Summary cards showing key route information */}
      <div className="map-summary-grid">
        <div className="summary-card">
          <span>Booking</span>
          <strong>{route.booking_ref}</strong>
        </div>

        <div className="summary-card">
          <span>Distance</span>
          <strong>{route.distanceKm} km</strong>
        </div>

        <div className="summary-card">
          <span>Estimated Time</span>
          <strong>{route.estimatedMinutes} min</strong>
        </div>

        <div className="summary-card">
          <span>Driver</span>
          <strong>{route.driverName}</strong>
        </div>
      </div>

      {/* Main map layout containing the fake map and side information panel */}
      <div className="map-layout">
        <div className="fake-map">
          {/* Decorative road lines used to make the map look more realistic */}
          <div className="map-road road-one"></div>
          <div className="map-road road-two"></div>
          <div className="map-road road-three"></div>

          {/* Pickup marker button */}
          <button
            className="map-marker pickup-marker"
            onClick={() => setSelectedMarker('pickup')}
            aria-label="Pickup marker"
          >
            P
          </button>

          {/* Taxi marker button.
              Its horizontal position changes based on the progress value. */}
          <button
            className="map-marker taxi-marker"
            style={{ left: `${20 + progress * 0.55}%` }}
            onClick={() => setSelectedMarker('taxi')}
            aria-label="Taxi marker"
          >
            🚕
          </button>

          {/* Destination marker button */}
          <button
            className="map-marker destination-marker"
            onClick={() => setSelectedMarker('destination')}
            aria-label="Destination marker"
          >
            D
          </button>

          {/* Route progress line.
              The inner route-progress width changes based on the slider value. */}
          <div className="route-line">
            <div
              className="route-progress"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Side panel displaying marker information and progress slider */}
        <div className="map-side-panel">
          {/* Display details based on which marker the user selected */}
          {renderMarkerDetails()}

          {/* Slider for simulating taxi progress along the route */}
          <div className="progress-control">
            <label htmlFor="routeProgress">Simulated taxi progress</label>

            <input
              type="range"
              id="routeProgress"
              min="0"
              max="100"
              value={progress}
              onChange={(event) => setProgress(Number(event.target.value))}
            />

            <p>{progress}% of route completed</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Export the RouteMap component so it can be used in other pages.
export default RouteMap;
