/* The one constant to change when the shared API service is up.
   Leave API_BASE empty and the site runs on the seeded content in data/site.js
   with registrations, messages and donations kept in the visitor's browser.
   Set it to the shared Node host (for example 'https://api.example.org') and
   every form posts to `${API_BASE}/api/luadhan/...` instead. */
window.API_BASE = 'https://instinct-api.vercel.app';
window.API_SLUG = 'luadhan';
