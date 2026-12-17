// Where the "Login" and "Get started" buttons send people.
// Set VITE_APP_URL in a .env file to point at a different PULSE app (e.g. http://localhost:5173 while developing).
const env = (typeof import.meta !== 'undefined' && import.meta.env) || {};

export const APP_URL = env.VITE_APP_URL || 'https://pulse-frontend-mt28.onrender.com';
export const LOGIN_URL = `${APP_URL}/login`;
export const SIGNUP_URL = `${APP_URL}/register`;

// Enquiry form submissions go to Formspree (they arrive by email).
export const ENQUIRY_URL = env.VITE_ENQUIRY_URL || 'https://formspree.io/f/xovozqky';
