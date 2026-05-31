// NAME: SOU YEE ID: 23195706

// Reusable message component for showing success and error messages.This component is used to display feedback after actions such as booking,searching, tracking, or assigning a driver.

// MessageBox receives two props:
// message - the text that will be displayed to the user
// type - controls whether the message is styled as success or error
function MessageBox({ message, type }) {
  // If there is no message, do not display anything on the page.
  if (!message) {
    return null;
  }

  // Choose the CSS class based on the message type.If the type is "success", use the success styling. Otherwise, use the error styling.
  const messageClass = type === 'success' ? 'message success' : 'message error';

  return (
    <div className={messageClass}>
      {/* Display the message text */}
      <p>{message}</p>
    </div>
  );
}

// Export the MessageBox component so it can be reused in other pages.
export default MessageBox;
