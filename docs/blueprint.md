# **App Name**: TempMail Detective

## Core Features:

- Email Input: A centered input field where the user can type the email address.
- Verify Button: A 'Verify Email' button to trigger the validation process.
- Syntax Validation: Use JavaScript RegEx to validate the email address format.
- Disposable Domain Check: Check the email's domain against a hardcoded list of disposable email providers.
- Real-time Feedback: Display validation results with corresponding visual cues.
- Status Messages: Display clear status messages: 'Syntax Valid. Domain appears to be clean,' 'Error: Invalid email format. Please check the address,' or 'Warning: This domain is a known disposable email provider.'

## Style Guidelines:

- Primary color: Teal (#008080) to convey security and trust.
- Background color: Light teal (#E0F8F8) for a clean, unobtrusive backdrop.
- Accent color: Dark slate gray (#2F4F4F) for contrast in buttons and highlights.
- Body and headline font: 'Inter', a grotesque-style sans-serif font.
- Centered layout with a focus on the input field and results area, ensuring responsiveness on all devices.
- Use simple, clear icons to represent email validation status (e.g., a checkmark for valid, an 'x' for invalid, and an exclamation point for suspicious).