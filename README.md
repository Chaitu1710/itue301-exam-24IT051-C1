# MediSlot – Clinic Appointment Booking System

## 1. Examination Information
- **Subject:** ITUE301 – Open-Book Practical Examination
- **University:** CHARUSAT University
- **Institute:** CSPIT
- **Set:** B
- **Roll Number:** 24IT051
- **Batch:** C1
- **Repository:** https://github.com/Chaitu1710/itue301-exam-24IT051-C1

---

## 2. Project Description
MediSlot is a full-stack MERN (MongoDB, Express.js, React, Node.js) clinic appointment booking and management system. Patients can register, log in, browse available doctors, book in-person or video consultations with automatic fee calculation, filter their appointments, and cancel booked visits. Doctors can log in to a lazy-loaded Doctor Panel to manage patient consultation status progressions.

---

## 3. Technology Stack
- **Frontend:** React 18, Vite 6, React Router DOM 7, React Context API, Axios, Responsive CSS
- **Backend:** Node.js, Express.js, Mongoose, bcryptjs, jsonwebtoken, dotenv, cors, node-cache, Node.js EventEmitter
- **Database:** MongoDB

---

## 4. Features
- JWT-based authentication with 1-hour expiry and bcrypt password hashing
- Role-based access control (`patient`, `doctor`, `admin`)
- Protected routes and lazy-loaded `DoctorPanel` (`React.lazy` + `Suspense`)
- Server-side fee calculation (20% discount for `video` consultations, rounded to nearest rupee)
- Duplicate slot conflict prevention (HTTP `409`)
- Doctor status progression (`booked` → `checked-in` → `in-consultation` → `completed`)
- In-memory caching of `GET /api/v1/doctors` using `node-cache` (60s TTL) with `X-Cache: HIT/MISS` headers and invalidation on `PATCH /api/v1/doctors/:id`
- Non-blocking event-driven SMS reminder simulation using `EventEmitter`

---

## 5. Folder Structure
```text
itue301-exam-24IT051-C1/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── appointmentController.js
│   │   ├── authController.js
│   │   └── doctorController.js
│   ├── events/appointmentEvents.js
│   ├── listeners/reminderListener.js
│   ├── middleware/
│   │   ├── authGuard.js
│   │   ├── authorize.js
│   │   ├── errorHandler.js
│   │   ├── notFound.js
│   │   ├── requestLogger.js
│   │   └── validateAppointment.js
│   ├── models/
│   │   ├── Appointment.js
│   │   ├── Doctor.js
│   │   └── User.js
│   ├── routes/
│   │   ├── appointmentRoutes.js
│   │   ├── authRoutes.js
│   │   └── doctorRoutes.js
│   ├── seed/seedDoctors.js
│   ├── utils/generateAppointmentNo.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AppointmentCard.jsx
│   │   │   ├── NavBar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── BookAppointmentPage.jsx
│   │   │   ├── DoctorPanel.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── MyAppointmentsPage.jsx
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── reports/
│   └── MediSlot_SetB_Report.pdf
├── .gitignore
├── package.json
└── README.md
```

---

## 6. Setup & Execution Instructions

### Prerequisites
- Node.js v18+ (tested on v24.11.1)
- MongoDB running locally on `mongodb://127.0.0.1:27017`

### Environment Variables
1. Copy `backend/.env.example` to `backend/.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/medislot
   JWT_SECRET=replace_with_a_secure_random_secret
   ```
2. Copy `frontend/.env.example` to `frontend/.env`:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

### Installation & Seeding
```bash
npm run install:all
npm --prefix backend run seed
```
The seed script creates 4 doctors (including 1 with `isAvailable: false`) and a default doctor login account:
- **Email:** `doctor@medislot.com`
- **Password:** `Doctor@123`

### Running the Application
- **Backend:** `npm --prefix backend start` (or `node backend/server.js`)
- **Frontend:** `npm --prefix frontend run dev`
- **Both concurrently:** `npm run dev`
- **Frontend Production Build:** `npm --prefix frontend run build`

---

## 7. API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | Public | Register a new patient (`role` forced to `patient`) |
| `POST` | `/api/v1/auth/login` | Public | Authenticate user and return 1h JWT |
| `GET` | `/api/v1/doctors` | Public | List all doctors (cached 60s, `X-Cache` header) |
| `PATCH` | `/api/v1/doctors/:id` | Doctor / Admin | Update doctor availability & invalidate cache |
| `POST` | `/api/v1/appointments` | Patient | Book appointment, compute fee, emit reminder event |
| `GET` | `/api/v1/appointments/my` | Patient | Get logged-in patient's appointments (newest first) |
| `PATCH` | `/api/v1/appointments/:id/cancel` | Patient (Owner) | Cancel a `booked` appointment |
| `PATCH` | `/api/v1/appointments/:id/status` | Doctor | Advance status (`booked` → `checked-in` → `in-consultation` → `completed`) |

### Richardson Maturity Model
This API reaches **Level 2 (HTTP Verbs & Status Codes)** because it models domain entities as URI resources (`/api/v1/doctors`, `/api/v1/appointments`) and uses standard HTTP methods (`GET`, `POST`, `PATCH`) with semantic status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`). It does not implement Level 3 HATEOAS hypermedia links in JSON payloads.

---

## 8. Performance & Verification Measurements

### Lazy Loading Build Output (`npm --prefix frontend run build`)
| Bundle | File | Raw Size | Gzip Size |
| :--- | :--- | :--- | :--- |
| Main JS Bundle | `dist/assets/index-CQNCFe13.js` | `258.20 kB` | `86.84 kB` |
| Lazy DoctorPanel Chunk | `dist/assets/DoctorPanel-B7bnFCSn.js` | `2.00 kB` | `0.85 kB` |

### Cache Response-Time Measurements (`GET /api/v1/doctors`)
| Request | Trial 1 (ms) | Trial 2 (ms) | Trial 3 (ms) | Average (ms) |
| :--- | :--- | :--- | :--- | :--- |
| **MISS** | 16.25 | 3.32 | 2.92 | **7.50** |
| **HIT** | 1.19 | 0.67 | 0.74 | **0.87** |

Cache HIT responses are ~8.6x faster than cache MISS responses because `node-cache` serves the serialized doctor list directly from in-memory RAM without querying MongoDB.

### Event-Driven Background Processing Evidence
Captured from server console during integration testing:
```text
[REMINDER] start 2026-12-08T08:41:34.078Z | MS-20261208-523FAF | Dr. Aarav Mehta | 2026-12-09 10:00
POST /api/v1/appointments 201 10ms
[REMINDER] done 2026-12-08T08:41:36.081Z | MS-20261208-523FAF
```
The HTTP `201` response completed in `10ms`, while the 2-second simulated SMS reminder finished asynchronously ~2 seconds later without blocking the client.

---

## 9. Scaling Analysis (3 Backend Instances Behind a Load Balancer)
1. **Local Cache Inconsistency:** `node-cache` stores data in each instance's private memory; invalidating `doctors:all` on Instance A leaves stale data on Instances B and C.
2. **In-Process EventEmitter:** `EventEmitter` only notifies listeners within the same Node.js process, so events emitted on one instance cannot be consumed by workers on other instances.
3. **Booking Race Condition:** Two simultaneous requests for the same `(doctorId, date, timeSlot)` routed to different instances can both pass the `findOne` check before either writes to MongoDB.
4. **Production Architecture:** Replace `node-cache` with a shared **Redis** cluster, replace `EventEmitter` with a distributed message broker (**RabbitMQ** or **Kafka**), enforce slot uniqueness atomically in MongoDB (e.g., partial unique index on `{ doctorId, date, timeSlot }` where `status != 'cancelled'`), and keep all backend instances **stateless** using JWTs.

