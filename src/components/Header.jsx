// NAME: SOU YEE ID: 23195706

// Reusable page header component used on all main pages.This component displays the CabsOnline logo/title, the page title,and an optional subtitle or description.

// Header receives two props:
// title - the main heading for the current page
// subtitle - optional text shown below the title
function Header({ title, subtitle }) {
  return (
    <div className="container header-container">
      {/* Main application logo/title section */}
      <h1 className="logotitle">
        {/* Taxi icon displayed inside the logo circle */}
        <span className="logo-circle">🚕</span>
        {/* Main website/system name */}
        CabsOnline
      </h1>

      {/* Page title, such as BOOKING, Admin Panel, or Track Booking */}
      <h2>{title}</h2>

      {/* 
        Subtitle is only displayed if a subtitle value is provided.
        This prevents an empty paragraph from appearing on pages without subtitles.
      */}
      {subtitle && <p className="intro">{subtitle}</p>}
    </div>
  );
}

// Export the Header component so it can be reused across different pages.
export default Header;
