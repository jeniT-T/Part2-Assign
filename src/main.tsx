// NAME: SOU YEE ID: 23195706

// Entry point for the React application.
// This file renders the main App.jsx component into the index.html page.

// Import React library.
import React from 'react';

// Import ReactDOM, which is used to connect React to the HTML page.
import ReactDOM from 'react-dom/client';

// Import the main App component.
// App.jsx controls the main page navigation and shared booking data.
import App from './App.jsx';

// Import the main CSS file for styling the application.
import './styles.css';

// Find the HTML element with id="root" in index.html,then render the React app inside that element.
ReactDOM.createRoot(document.getElementById('root')).render(
  // React.StrictMode helps detect possible problems during development.
  <React.StrictMode>
    {/* Display the main App component */}
    <App />
  </React.StrictMode>
);
