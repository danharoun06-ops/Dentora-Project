# Dentora Frontend

Dentora is a dental-care platform that brings appointments, patient records and AI-assisted X-ray screening together, with every result reviewed by a dentist. This repository contains the **web frontend** (graduation project), built with Next.js and Tailwind CSS.

The app has three role-based areas: **Patient**, **Dentist** and **Admin**, plus shared authentication pages.

## Features

### Authentication
- Login and registration with role selection (Patient / Dentist / Admin)
- Client-side validation (name, email, password strength) with inline error messages
- Server error handling (network failure, duplicate email, wrong credentials)

### Patient area (`/patient`)
- Dashboard
- Book an appointment
- Medical records
- X-ray results
- AI assistant
- Alerts / notifications
- Settings
- Patient type selection (`/patient-type`) and a dedicated child experience (`/child-journey`)

### Dentist area (`/dentist`)
- Dashboard
- Patient records
- X-ray review
- AI assistant
- Alerts / notifications
- Profile
- Settings

### Admin area (`/admin`)
- Dashboard
- Alerts
- Settings

### General
- Bilingual UI: English and Arabic, with automatic RTL/LTR switching
- Light and dark themes
- Language and theme persisted between visits
- Responsive layout

## Tech Stack

| Area      | Choice                                  |
| --------- | --------------------------------------- |
| Framework | Next.js (App Router)                    |
| UI        | React                                   |
| Styling   | Tailwind CSS 4 (`@tailwindcss/postcss`) |
| Icons     | lucide-react                            |
| Fonts     | Plus Jakarta Sans (EN), Cairo (AR)      |

See `package.json` for the exact dependency versions.

## Getting Started

### Prerequisites

- Node.js 18.18 or newer
- npm
- The Dentora backend running (see the API URL below)

### Installation

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app runs at <http://localhost:3000>.

### Environment Variables

Copy `.env.example` to `.env.local` and adjust the values.

| Variable              | Example                     | Description                      |
| --------------------- | --------------------------- | -------------------------------- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:5000/api` | Base URL of the backend REST API |

> Never commit `.env` or `.env.local`. Only `.env.example` should be tracked.

### Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm start`     | Serve the production build   |

## Project Structure

```
src/
├── app/                      # Next.js App Router pages
│   ├── layout.jsx            # Root layout, fonts, providers
│   ├── page.jsx              # Entry route
│   ├── globals.css           # Tailwind import and theme tokens
│   ├── login/                # Login page
│   ├── register/             # Registration page
│   ├── patient-type/         # Patient type selection
│   ├── child-journey/        # Child-friendly experience
│   ├── patient/              # Patient area
│   │   ├── alerts/  assistant/  book/  records/  settings/  xray/
│   │   └── layout.jsx  page.jsx
│   ├── dentist/              # Dentist area
│   │   ├── alerts/  assistant/  profile/  records/  settings/  xray/
│   │   └── layout.jsx  page.jsx
│   ├── admin/                # Admin area
│   │   ├── alerts/  settings/
│   │   └── layout.jsx  page.jsx
│   └── api/                  # Next.js route handlers
├── api/                      # Frontend API layer
│   ├── client.js             # Base request helper
│   ├── auth.js               # Login / register
│   ├── session.js            # Session handling
│   ├── data.js               # Application data requests
│   ├── ai.js                 # AI features
│   ├── admin.js              # Admin requests
│   └── notifications.js      # Alerts / notifications
├── components/
│   ├── admin/  dentist/  patient/   # Role-specific components
│   ├── AuthLayout.jsx        # Split-screen auth layout
│   ├── InputField.jsx        # Input with icon and error text
│   ├── RoleTabs.jsx          # Role selector
│   └── ToothIcon.jsx         # Brand icon
├── context/
│   └── SettingsContext.jsx   # Language, theme and role state
├── data/                     # Mock / static data
│   ├── mock.js  mockDentist.js  adminMock.js  characters.js
├── hooks/
│   ├── useApi.js             # Data fetching helper
│   ├── useCurrentUser.js     # Current logged-in user
│   └── usePersistedState.js  # State persisted in the browser
├── utils/
│   ├── format.js             # Formatting helpers
│   └── validators.js         # Form validators
├── i18n.js                   # Shared translations (EN / AR)
├── i18n-patient.js           # Patient area translations
├── i18n-dentist.js           # Dentist area translations
└── i18n-admin.js             # Admin area translations
```

## Internationalization and Theming

- UI text is split by area: `i18n.js` (shared and auth), `i18n-patient.js`, `i18n-dentist.js` and `i18n-admin.js`. Add every new string in both English and Arabic.
- `SettingsContext` provides the current language, theme and role, a translation helper and the toggles for language and theme. Use it with `useSettings()` in client components.
- Arabic switches the page direction to RTL; dark mode toggles the `dark` class on `<html>`.
- Brand colors and fonts are defined in `src/app/globals.css`.

## Backend Integration

The frontend talks to a REST API at `NEXT_PUBLIC_API_URL`. All requests go through the modules in `src/api/` (`client.js` is the shared base). Authentication uses `POST /auth/register` and `POST /auth/login` with `{ name?, email, password, role }`, where `role` is `patient`, `dentist` or `admin`; a successful response returns a `token`.

Some screens use sample data from `src/data/` during development.

## Team and Credits

Graduation project, 2026.