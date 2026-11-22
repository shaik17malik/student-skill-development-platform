
# Student Skill Development Platform (SSP)

A collegiate web application designed to help college students cultivate and benchmark **human-centric soft skills** (interpersonal communication, active listening, negotiation, workplace empathy, leadership, professional etiquette, time management) through structured modular curriculum, situational assessments, practical challenges evaluated by faculty, mock interview labs, personalized learning paths, and verifiable PDF transcripts.

---

## Local Development URLs

After starting the frontend and backend, open:

- **Frontend Client (React + Vite):** [http://127.0.0.1:5173](http://127.0.0.1:5173) (or [http://localhost:5173](http://localhost:5173))
- **Backend API (FastAPI + Uvicorn):** [http://127.0.0.1:8000](http://127.0.0.1:8000)
- **Interactive Swagger / OpenAPI Docs:** [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
- **Alternative ReDoc Documentation:** [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)
- **Health Check Status:** [http://127.0.0.1:8000/api/health](http://127.0.0.1:8000/api/health)

---

## Development Demo Accounts

The primary backend can seed development-only demo users. Configure unique values for `DEMO_ADMIN_PASSWORD`, `DEMO_FACULTY_PASSWORD`, and `DEMO_STUDENT_PASSWORD` in `server/.env` before starting the development server. The values are intentionally not included in this repository or printed by the seeder. Demo accounts are disabled outside development mode.

The alternate `backend/` implementation uses `DEMO_PASSWORD` from `backend/.env` when running its standalone seed script.

---

## 🛠️ Technology Stack

### Frontend (`client/`)
- **Framework:** React 18 with Vite
- **Styling:** Tailwind CSS **v3.4** (Dark navy/indigo collegiate theme)
- **Routing:** React Router DOM v6 with role-guarded routes (`ProtectedRoute`, `RoleRoute`)
- **HTTP Client:** Axios instance with request/response interceptors (auto-attaches JWT, handles 401 logout)
- **Visualizations:** Recharts (Radar charts for competencies, Bar charts for weekly learning velocities)
- **Icons:** Lucide React
- **Notifications:** react-hot-toast

### Backend (`server/`)
- **Framework:** FastAPI (Python 3.12, fully asynchronous) with Uvicorn
- **Database Driver:** Motor (async MongoDB driver) with Pydantic v2 document models
- **Database Resilience:** Connects to local MongoDB (`mongodb://localhost:27017`) or MongoDB Atlas. In development without a live local port 27017, seamlessly falls back to `mongomock-motor` with automatic auto-seeding.
- **Security & Cryptography:** `bcrypt` (direct threadpooled execution) and `PyJWT`
- **Rate Limiting:** SlowAPI limiter
- **Reporting:** ReportLab (official PDF skill portfolio and certificates)
- **Testing:** pytest, pytest-asyncio, httpx

The primary application is the `client/` and `server/` pair. The archive also contains a separate `frontend/` and `backend/` implementation.

---

## 📐 Platform Core Architecture

```
student-skill-development-platform/
|-- .env.example
|-- API_DOCS.md
|-- PROGRESS.md
|-- client/
|   |-- src/
|   |-- package.json
|-- server/
|   |-- app/
|   |   |-- core/
|   |   |-- routers/
|   |   |-- schemas/
|   |   |-- services/
|   |   |-- utils/
|   |-- scripts/
|   |-- tests/
|   |-- requirements.txt
|-- backend/                (alternate standalone FastAPI implementation)
|-- frontend/               (alternate standalone React implementation)
|-- .gitignore
|-- START.bat
```

---

## 💡 Key Educational Features

1. **Collegiate Soft-Skills Curriculum:** 12 human-centric behavioral disciplines (no coding or programming courses) with 24+ structured modules and bite-sized lessons.
2. **Objective Skill Assessments:** 20-question situational diagnostic test with server-side answer sanitization (answers are never leaked to client JSON).
3. **Transparent Scoring Formula:** Documented equation:
   $$\text{Overall Readiness} = (\text{Assessment Score} \times 0.40) + (\text{Activities Average} \times 0.40) + (\text{Module Progress} \times 0.20)$$
4. **Practical Roleplay Challenges:** Students submit situational responses (text + attachments) graded by faculty using criterion-by-criterion rubrics.
5. **STAR Method Mock Interview Lab:** Guided preparation for collegiate placement behavioral interviews with model answer accordions and self-evaluations.
6. **Smart Recommendations:** Automatically identifies the student's lowest scoring competencies and prioritizes targeted coursework.
7. **Official PDF Skill Portfolio:** Generates ReportLab PDF transcripts ready for employer placement verification.
8. **Gamification & Hall of Fame:** Points ledger with unique compound indexing to prevent double-awarding, badges, and a privacy-preserving leaderboard.

---

## Setup and Installation

### Prerequisites

- Python 3.12 or newer
- Node.js 18 or newer and npm
- MongoDB locally, or a MongoDB Atlas connection string

### Primary application: `server/` and `client/`

#### Backend

From the repository root, create a Python environment, install dependencies, and configure local settings:

```powershell
cd server
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
if (-not (Test-Path .env)) { Copy-Item ..\.env.example .env }
```

Edit `server/.env`. Set a strong, unique `JWT_SECRET`, the correct `MONGODB_URI`, and the three demo passwords if you want development demo accounts. Keep this file local; it is ignored by Git.

Start the API from the `server/` directory:

```powershell
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

#### Frontend

In another terminal:

```powershell
cd client
npm ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm run dev -- --host 127.0.0.1 --port 5173
```

The Vite API URL is configured with `VITE_API_URL` in `client/.env`.

#### Tests and production build

```powershell
cd server
python -m pytest
cd ..\client
npm run build
```

### Environment variables

| Variable | Used by | Purpose |
| :--- | :--- | :--- |
| `MONGODB_URI` | `server/`, `backend/` | MongoDB connection string |
| `MONGODB_DB_NAME` | `server/` | Main application database |
| `DATABASE_NAME` | `backend/` | Alternate backend database |
| `JWT_SECRET` | Both backends | Local signing secret; use a strong private value |
| `DEMO_ADMIN_PASSWORD` | `server/` | Local development admin seed password |
| `DEMO_FACULTY_PASSWORD` | `server/` | Local development faculty seed password |
| `DEMO_STUDENT_PASSWORD` | `server/` | Local development student seed password |
| `DEMO_PASSWORD` | `backend/` | Alternate backend seed password |
| `VITE_API_URL` | `client/`, `frontend/` | API URL used by the Vite client |

Use the committed `.env.example` files as templates. Put real values only in ignored `.env` files; do not commit them.

### Alternate implementation: `backend/` and `frontend/`

These directories contain a separate FastAPI/PyMongo backend and React/Vite frontend.

#### Backend

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Set the local database, signing secret, and `DEMO_PASSWORD` in `backend/.env`. Seed the development database and start the API:

```powershell
python seed.py
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

#### Frontend

In another terminal:

```powershell
cd frontend
npm ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm run dev -- --host 127.0.0.1 --port 5173
```

Set `VITE_API_URL` in `frontend/.env` to the alternate backend URL if needed.

## Screenshots

Screenshots are not included yet. Add application captures under `docs/screenshots/` and link them here when available.

## Future Improvements

- Add CI workflows for backend tests and frontend production builds.
- Add deployment-specific configuration and operational health checks.
- Expand accessibility and end-to-end browser coverage.
- Add reviewed screenshots and deployment documentation.

## API Documentation

See [API_DOCS.md](API_DOCS.md) for endpoint details and [PROGRESS.md](PROGRESS.md) for the implementation checklist.
