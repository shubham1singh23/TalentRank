# TalentRank MERN Authentication

A complete MERN authentication starter with role-based access control for two roles: `recruiter` and `jobApplicant`.

## Tech
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, dotenv, cors
- Frontend: React (Vite), React Router, Context API, Axios

## Roles & Access
- Role is chosen during registration
- Protected API routes and pages
  - Recruiter-only routes/pages require role `recruiter`
  - Applicant-only routes/pages require role `jobApplicant`

## Project Structure
```
server/               # Backend
  controllers/
  middlewares/
  models/
  routes/
  .env.example
  package.json
  server.js
client/               # Frontend
  src/
    components/
    context/
    pages/
    App.jsx
    main.jsx
  .env.example
  index.html
  package.json
  vite.config.js
```

## Backend Setup
1. Navigate to server folder
   ```bash
   cd server
   ```
2. Copy env and set values
   ```bash
   copy .env.example .env   # Windows
   # or
   cp .env.example .env     # macOS/Linux
   ```
3. Install dependencies
   ```bash
   npm install
   ```
4. Run the server
   ```bash
   npm run dev
   ```
   The server runs on http://localhost:5000 by default.

Required env vars in `server/.env`:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/talentrank
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=1h
CLIENT_ORIGIN=http://localhost:5173
```

## Frontend Setup
1. Open a new terminal and navigate to client folder
   ```bash
   cd client
   ```
2. Optional: set API base URL (defaults to http://localhost:5000)
   ```bash
   copy .env.example .env
   ```
3. Install dependencies
   ```bash
   npm install
   ```
4. Run the app
   ```bash
   npm run dev
   ```
   The app runs on http://localhost:5173

## Usage
- Register a new user and choose a role: Recruiter or Job Applicant
- After login/register:
  - Recruiters are routed to `/recruiter`
  - Applicants are routed to `/applicant`
- JWT is stored in localStorage
- Protected pages are enforced using a `PrivateRoute` and role checks

## API
- `POST /api/auth/register` { name, email, password, role }
- `POST /api/auth/login` { email, password }
- `GET /api/auth/recruiter-dashboard` (Auth, role: recruiter)
- `GET /api/auth/applicant-dashboard` (Auth, role: jobApplicant)

## Security Notes
- Passwords are hashed with bcryptjs (salt rounds = 10)
- JWT expiry defaults to 1 hour
- Meaningful error messages for unauthorized/invalid login attempts

## License
MIT 