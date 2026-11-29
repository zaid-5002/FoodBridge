# FoodBridge

**Good Food Deserves Another Chance.**

FoodBridge is a food donation platform that connects restaurants, hostels, supermarkets and individuals who have surplus food with NGOs and people who need it. The entire app runs in the browser with no backend or external services — all data persists in `localStorage`.

## Features

### Landing page
- Professional hero with headline and call-to-action buttons
- How it works section (3-step flow)
- Benefits grid and impact statistics
- Navigation with Login and Register

### Authentication
- Registration with Donor or Receiver role selection
- Login and logout
- Role-based dashboard routing
- Demo accounts pre-loaded for instant testing

### Donor dashboard
- Stats: total donations, available food, completed donations, pending requests
- Add, edit, view and delete food donations (name, description, quantity, category, pickup location, expiry date, image URL)
- View incoming requests and approve or reject them
- Mark approved donations as collected

### Receiver dashboard
- Stats: available food, pending/approved/collected request counts
- Browse available food with search and filters (category, location)
- View food details and expiry information
- Request available food with quantity and message
- View submitted requests and their statuses

### Admin dashboard
- Stats: total users, donations, pending requests, completed donations
- View all registered users, donations and requests
- Platform activity overview
- Admin access restricted to the demo admin account

### Functional guarantees
- Data persists across page refreshes via `localStorage`
- Form validation with inline error messages
- Prevents requests on expired or unavailable food
- Prevents request quantities exceeding what's available
- Correct status transitions (available → approved → collected; pending → approved/rejected → collected)
- Meaningful empty states when there is no data
- Every button is functional — no placeholder UI

## Technology stack
- **React.js** (JavaScript / JSX)
- **Vite** for project setup and builds
- **React Router** for navigation
- **Lucide React** for icons
- **CSS** for styling (single design system in `src/index.css`)
- **localStorage** for persistent data — no Supabase, Firebase, MySQL, PHP or backend servers

## Getting started

```bash
npm install
npm run dev
```

The app runs at the URL Vite prints (typically `http://localhost:5173`).

## Demo accounts

| Role     | Email                    | Password      |
| -------- | ------------------------ | ------------- |
| Admin    | admin@foodbridge.org     | `admin123`    |
| Donor    | donor@foodbridge.org     | `donor123`    |
| Receiver | receiver@foodbridge.org  | `receiver123` |

On the login page, click **Fill** next to any demo account to autofill the credentials. You can also register your own Donor or Receiver account at any time.

## Project structure

```
src/
  components/        Reusable UI building blocks
    Navbar.jsx
    Footer.jsx
    Modal.jsx
    EmptyState.jsx
    FoodThumb.jsx
    DonationForm.jsx
    ProtectedRoute.jsx
  lib/               Data layer and context providers
    storage.js       localStorage CRUD + seed data
    auth.jsx         Auth context provider
    toast.jsx        Toast notification context
    utils.js         Date / expiry / formatting helpers
  pages/             Route-level views
    Landing.jsx
    HowItWorks.jsx
    Impact.jsx
    Login.jsx
    Register.jsx
    DonorDashboard.jsx
    ReceiverDashboard.jsx
    AdminDashboard.jsx
    NotFound.jsx
  App.jsx            Router + providers
  main.jsx           Entry point
  index.css          Full design system
```

## Deployment

The project is ready to deploy to **Vercel** or **Netlify**.

- **Vercel**: `vercel.json` is included with SPA rewrites so all routes serve `index.html`.
- **Netlify**: `public/_redirects` is included with the SPA fallback rule.

Build command: `npm run build`  
Output directory: `dist`

## Available scripts

| Script           | Description                       |
| ---------------- | --------------------------------- |
| `npm run dev`    | Start the Vite dev server         |
| `npm run build`  | Production build into `dist/`     |
| `npm run preview`| Preview the production build      |
| `npm run lint`   | Run ESLint                        |

## Resetting data

All data lives in the browser's `localStorage` under the `foodbridge:` namespace. To reset to the original sample data, clear site data / localStorage in your browser devtools and refresh.
