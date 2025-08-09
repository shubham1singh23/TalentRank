# TalentRank Frontend

Premium, modern authentication UI for TalentRank built with React, Vite, Tailwind CSS, and role-based routing.

## Requirements
- Node.js 18+

## Setup
1. Install dependencies
   ```bash
   npm install
   ```
2. Configure API base URL (optional; defaults to http://localhost:5000)
   ```bash
   cp .env.example .env
   # edit VITE_API_URL as needed
   ```
3. Run the dev server
   ```bash
   npm run dev
   ```

## Tech
- React + Vite
- Tailwind CSS
- React Router
- Context API
- Framer Motion (page transitions)
- Heroicons (icons)

## Structure
```
src/
  assets/           # logo assets
  components/       # UI components
  context/          # auth context
  layouts/          # dashboard layout
  pages/            # auth + dashboard pages
  App.jsx
  main.jsx
  index.css
```

## Branding
- Primary: #1E40AF
- Secondary: #3B82F6
- Neutral backgrounds with subtle gradients
- Logo used across navbar and auth pages (see `src/assets/logo.svg`)

## Notes
- JWT is stored in localStorage (provided by backend flows)
- Protected routes use a `PrivateRoute` component with role checks 