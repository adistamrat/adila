# Adila Hotel backend

Netlify Functions + Netlify Blobs. No server or database to run.

## What it adds
| Endpoint | Purpose |
|---|---|
| POST /api/enquiry | Contact form -> stored + alert |
| POST /api/booking | Booking bar -> stored + alert (name, phone, room, dates, guests) |
| GET  /api/rooms | Live nightly prices set from admin (falls back to data.js) |
| /admin/ | Dashboard: view requests, set status/notes, delete, edit room prices |

Protections: honeypot, same-origin check, per-IP rate limits, input validation,
signed HttpOnly admin cookie, login throttling.

## Install
1. Copy these into your project (merge, don't replace): `netlify.toml`, `netlify/`, `public/admin/`,
   `robots.txt` (to `public/`), `package.json` (adds @netlify/blobs), `src/App.jsx`.
2. Append `styles.additions.css` to `src/styles.css`.
3. Optional: delete the hidden `<form name="enquiry" data-netlify...>` from index.html (no longer used).
4. Netlify > Site settings > Environment variables: set everything in `.env.example`
   (ADMIN_PASSWORD and SESSION_SECRET are required; Telegram/Resend are optional).
5. `npm install`, then `git push` (or `netlify deploy --prod`).
6. Local test: `npm run dev:full` (Vite alone cannot run the functions), admin at http://localhost:8888/admin/

## Notes
- Room names are listed in `netlify/functions/_lib.js` (ROOM_NAMES). Update both files if you rename rooms.
- Rate-limit counter blobs accumulate slowly; they are tiny and can be cleared from the Netlify Blobs UI.
