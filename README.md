# Todo App (Firebase + Vanilla JS)

An authenticated, single-page todo dashboard with light theme, Firebase Auth for sign-in/up, and Firestore for per-user tasks. Built with vanilla JS + Tailwind CDN, bundled via webpack.

## Features
- Email/password auth (sign in and sign up).
- Per-user task storage in Firestore.
- Add tasks with title and optional description.
- Inline edit with form prefill and updated timestamps.
- Completion checkbox with strike-through styling.
- Delete with themed dustbin icon.
- Collapsible task details: description, created time, last updated time.
- Light theme only; responsive layout with Tailwind utility classes.

## 📸 Screenshots

<p align="center">
  <img src="demo/authentication.png" width="45%" />
  <img src="demo/dashboard.png" width="45%" />
</p>


## Tech Stack
- Frontend: Vanilla JS, Tailwind (CDN), webpack bundling.
- Backend: Firebase Auth + Firestore.
- Tooling: webpack, webpack-dev-server.

## Project Structure
```
authentication/
	auth.html          # Auth page entry
	styleauth.css      # Auth-specific styling
dashboard/
	dash.html          # Dashboard entry
	styledash.css      # Dashboard-specific styling
src/
	auth.js            # Auth page logic
	dash.js            # Dashboard logic (tasks CRUD, UI)
	firebase.js        # Firebase init (replace config for your project)
dist/
	scriptauth.js      # Built bundle for auth
	scriptdash.js      # Built bundle for dashboard
webpack.config.js
package.json
```

## Prerequisites
- Node.js 18+ recommended.
- A Firebase project with Email/Password sign-in enabled and Firestore in test/prod mode as you prefer.

## Setup
1) Install dependencies:
```
npm install
```

2) Configure Firebase:
Edit `src/firebase.js` with your own Firebase project credentials (apiKey, authDomain, projectId, etc.).

3) Build bundles:
```
npm run build
```
This outputs `dist/scriptauth.js` and `dist/scriptdash.js` referenced by the HTML files.

4) Run dev server (optional):
```
npm start
```
This uses `webpack-dev-server`; adjust `webpack.config.js` if you change entry paths or ports.

5) Open the app:
- Auth page: `authentication/auth.html`
- On successful auth you are routed to `dashboard/dash.html`.

## Usage Notes
- Tasks are scoped to the authenticated user (`users/{uid}/tasks`).
- Each task stores: `title`, `desc`, `createdAt`, `updatedAt`, `completed`.
- Editing a task updates `updatedAt`; completion toggle also updates `updatedAt`.
- Collapsible detail section shows description plus created/updated timestamps.

## Deployment
- Any static host works (GitHub Pages, Netlify, Vercel, Firebase Hosting). Ensure the built `dist` files are uploaded with the HTML and CSS.
- If using Firebase Hosting, set your public folder to the project root (or a dedicated build output) and rewrite to the HTML entry points as needed.

## Improvements to Consider
- Add form validation and inline error states.
- Add pagination or infinite scroll for large task lists.
- Add filters (completed/active) and search.
- Support file attachments or reminders via Cloud Functions.
- Swap Tailwind CDN for a compiled Tailwind build for production optimization.

## License
ISC

