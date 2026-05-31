// NAME: SOU YEE ID: 23195706

// Reusable form input component used to keep form fields consistent across the application.This component helps avoid repeating the same label and input structure multiple times.

// FormField receives values from the parent component.
// These props control the label, input type, value, placeholder, and change event.
function FormField({
  label,
  id,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
}) {
  return (
    <div className="formgroup">
      {/* Label connected to the input using htmlFor and id */}
      <label htmlFor={id}>
        {label} {required && '*'}
      </label>

      {/* 
        Reusable input field:
        - type controls whether it is text, time, date, etc.
        - id connects the input to the label
        - name is used to update the correct form field in state
        - value stores the current input value
        - onChange updates the parent component when the user types
        - placeholder shows example text inside the input
      */}
      <input
        type={type}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}

// Export the FormField component so it can be reused in pages such as BookingPage.jsx
export default FormField;
