# MediSlot — Clinic Appointment Booking System

A full-stack healthcare appointment booking platform built with **React + Vite** (frontend) and **Node.js + Express + MongoDB/Mongoose** (backend).

---

## Project Structure

```text
AWDF_EXAM/
├── frontend/
│   ├── src/
│   │   ├── classes/        # OOP client-side helpers (CalendarHelper)
│   │   ├── components/     # Atomic & functional UI components (controls, scheduling, display, feedback, appointments, navigation)
│   │   ├── context/        # Global AuthContext ({ user, token, role, login, logout })
│   │   ├── hooks/          # Custom hooks (useAuth)
│   │   ├── layouts/        # Shared responsive shell (AppLayout)
│   │   ├── pages/          # LoginPage, BookAppointmentPage, MyAppointmentsPage, DoctorPanel
│   │   ├── routes/         # AppRouter & ProtectedRoute
│   │   ├── services/       # OOP API client & services (ApiClient, AuthService, DoctorService, AppointmentService)
│   │   ├── styles/         # Design tokens, base styles, animations, layout & component CSS
│   │   └── utils/          # Formatting and fee calculation helpers
│   └── vite.config.js      # Vite + Tailwind v4 + /api proxy to localhost:5000
│
└── backend/
    ├── server.js           # Express app bootstrap, DB connection, middleware, routes & error handlers
    └── src/
        ├── config/         # EnvConfig (dotenv) & NodeCache (60s TTL)
        ├── controllers/    # OOP controllers (AuthController, DoctorController, AppointmentController)
        ├── db/             # Reusable Mongoose connection & idempotent seedDoctors script
        ├── events/         # AppointmentEvents (extends EventEmitter)
        ├── listeners/      # Non-blocking async reminderListener
        ├── middleware/     # requestLogger, authGuard, authorize, validateAppointment, errorHandler
        ├── models/         # Mongoose schemas (User, Doctor, Appointment)
        ├── routes/         # Express route definitions
        └── utils/          # Appointment number generator, fee calculator & date normalizer
```

---

## Setup & Running Locally

### 1. Backend (`backend/`)
Create `backend/.env` (see `backend/.env.example`):
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Install dependencies, seed sample doctors, and start the server:
```powershell
cd backend
npm install
npm run seed
npm start
```

### 2. Frontend (`frontend/`)
```powershell
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.

### Seeded Doctor Accounts (`npm run seed`)
| Doctor | Specialization | Fee | Available | Email | Password |
|---|---|---:|---|---|---|
| Dr. Ananya Mehta | General Medicine | ₹500 | Yes | `ananya.mehta@medislot.com` | `Doctor@123` |
| Dr. Rohan Kulkarni | Cardiology | ₹1200 | Yes | `rohan.kulkarni@medislot.com` | `Doctor@123` |
| Dr. Priya Nair | Dermatology | ₹800 | Yes | `priya.nair@medislot.com` | `Doctor@123` |
| Dr. Vikram Joshi | Orthopedics | ₹900 | No | `vikram.joshi@medislot.com` | `Doctor@123` |

---

## REST API Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/v1/auth/register` | Public | Register a new patient (`bcrypt` password hash, role always forced to `patient`) |
| `POST` | `/api/v1/auth/login` | Public | Verify password and issue 1-hour JWT `{ id, role }` |
| `GET` | `/api/v1/doctors` | Public | List doctors (`node-cache` 60s TTL with `X-Cache: MISS` / `HIT`) |
| `GET` | `/api/v1/doctors/:id/availability?date=YYYY-MM-DD` | Public | Check doctor availability and occupied time slots for a date |
| `PATCH` | `/api/v1/doctors/:id` | Doctor | Toggle `isAvailable` and invalidate `doctors:all` cache |
| `POST` | `/api/v1/appointments` | Patient | Book appointment (server fee calculation, `409` conflict guard, emits `appointment-booked`) |
| `GET` | `/api/v1/appointments/my` | Patient | List authenticated patient's appointments sorted newest first |
| `GET` | `/api/v1/appointments/doctor` | Doctor | List clinic appointments for Doctor Panel status progression |
| `PATCH` | `/api/v1/appointments/:id/cancel` | Owner | Cancel a `booked` appointment (`403` if not owner, `400` if not `booked`) |
| `PATCH` | `/api/v1/appointments/:id/status` | Doctor | Advance status sequentially: `booked → checked-in → in-consultation → completed` |

### Fee Calculation Rule
- **In-person:** `100%` of doctor's `consultationFee`
- **Video:** `80%` of doctor's `consultationFee`, rounded to the nearest rupee

---

## Richardson Maturity Model (Task 3)

**Level Reached: Level 2 — HTTP Verbs & Status Codes**

The MediSlot API models distinct domain resources under `/api/v1/` (`/auth`, `/doctors`, `/appointments`) and uses standard HTTP methods (`GET`, `POST`, `PATCH`) with semantic status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`). It does not reach Level 3 because JSON responses do not embed HATEOAS hypermedia control links for dynamic state transitions.

---

## Frontend Lazy Loading Performance (Task 2)

`DoctorPanel` (`/doctor`) is code-split using `React.lazy()` and `<Suspense fallback={<LoadingIndicator label="Loading doctor tools…" />}>` in `frontend/src/routes/AppRouter.jsx` so patient visits do not download doctor-only code upfront.

| Build Configuration | Main JS Bundle (`index-*.js`) | Separate Lazy Chunk (`DoctorPanel-*.js`) |
|---|---:|---:|
| **Before Lazy Loading** (eager import) | `343.85 kB` (`102.68 kB` gzip) | — |
| **After Lazy Loading** (`React.lazy` + `Suspense`) | `338.31 kB` (`102.40 kB` gzip) | `7.97 kB` (`2.62 kB` gzip) |
