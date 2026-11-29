# Vortex School India — Responsive React Landing Page

A single-page React 18 + Vite marketing site built from the supplied desktop/mobile references. It uses semantic HTML, reusable components, CSS Modules and the supplied optimized WebP/SVG assets.

## Requirements
- Node.js 18+ and npm
- Python 3.9+ for the supplied local registration API

## Frontend setup
```bash
npm install
cp .env.example .env
npm run dev
```
Open the Vite URL printed in the terminal (default `http://127.0.0.1:5173`).

## Registration API (local development)
In a separate terminal, from `INPUT_FILES/REGISTRATION_API` in the original delivery bundle:
```bash
python server.py
```
Health check: `http://127.0.0.1:8765/health`

The frontend sends `POST /api/register` with `name`, `email`, `organisation` and `consent`. Configure `VITE_API_BASE_URL` in `.env` if the API runs on a different base URL. The supplied API is a local development service only; it is not deployed as a public backend. A deployed frontend needs an approved reachable API endpoint before online registration can work.

Do not commit `.env`, the generated SQLite database, or personal registration data.

## Components
- `Header.jsx` — responsive accessible navigation and Escape-key close behavior
- `Hero.jsx` — hero copy, CTA and learning illustration
- `Benefits.jsx` — three benefit cards
- `Programs.jsx` — three program cards and WebP artwork
- `RegistrationForm.jsx` — required name/email/consent, optional organisation, validation, API request and status feedback
- `FAQ.jsx` — keyboard-operable native disclosure sections
- `Footer.jsx` — branded footer

## Responsive breakpoints
- Mobile: up to 767px
- Tablet: 768px–1023px
- Desktop: 1024px and wider

Target widths: 320, 375, 390, 768 and 1440px.

## Build
```bash
npm run build
npm run preview
```

## Testing record
`npm run build` is the production build check. See `INPUT_FILES/QA/QA_TEST_CASES.csv` and `INPUT_FILES/QA/BROWSER_TEST_MATRIX.csv` in the delivery bundle. QA and browser matrix entries must be completed only after running the relevant checks in the target browsers. The local API is documented separately and should be running to test successful registration and server-side validation.
