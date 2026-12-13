# Student Skill Development Platform (SSP)

A full-stack collegiate web application designed to help college students build, benchmark, and showcase placement readiness and core aptitude competencies (**Quantitative Aptitude**, **Logical Reasoning**, and **Verbal Ability**) through video-guided modular lessons, timed diagnostic assessments, practical challenges, personalized learning paths, gamified progress tracking, and verifiable PDF skill portfolios.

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

The primary backend can seed development-only demo users. Configure unique values for `DEMO_ADMIN_PASSWORD`, `DEMO_FACULTY_PASSWORD`, and `DEMO_STUDENT_PASSWORD` in `server/.env` before starting the development server. Real credentials and `.env` files are intentionally excluded from version control. Demo accounts are disabled outside development mode.

The alternate `backend/` implementation uses `DEMO_PASSWORD` from `backend/.env` when running its standalone seed script.

---

## Technology Stack

### Frontend (`client/`)
- **Framework:** React 18 with Vite
- **Styling:** Tailwind CSS **v3.4** with emerald/collegiate light & dark theme tokens
- **Routing:** React Router DOM v6 with role-guarded routes (`ProtectedRoute`, `RoleRoute`)
- **HTTP Client:** Axios instance with request/response interceptors (auto-attaches JWT, handles 401 logout)
- **Visualizations:** Recharts (Radar charts for competencies, Bar charts for weekly learning velocities)
- **Forms & UI:** `react-hook-form`, `lucide-react`, `react-hot-toast`

### Backend (`server/`)
- **Framework:** FastAPI (Python 3.12, fully asynchronous) with Uvicorn
- **Database Driver:** Motor (async MongoDB driver) with Pydantic v2 schemas and idempotent collection indexes
- **Database Resilience:** Connects to local MongoDB (`mongodb://localhost:27017`) or MongoDB Atlas. In development without a live MongoDB instance on port 27017, seamlessly falls back to `mongomock-motor` with automatic seeding and local JSON snapshot persistence
- **Security & Cryptography:** `bcrypt` and `PyJWT` with HTTP security headers middleware
- **Rate Limiting:** SlowAPI limiter
- **Reporting:** ReportLab (official PDF skill portfolio and transcripts)
- **Testing:** `pytest`, `pytest-asyncio`, `httpx`

The primary application is the `client/` and `server/` pair. The repository also preserves an alternate standalone `frontend/` and `backend/` implementation.

---

## Platform Core Architecture

```text
student-skill-development-platform/
|-- .env.example
|-- .gitignore
|-- API_DOCS.md
|-- PROGRESS.md
|-- README.md
|-- START.bat
|-- start-platform.bat
|-- start-platform.ps1
|-- .vscode/
|-- client/
|   |-- public/
|   |-- src/
|   |   |-- components/
|   |   |-- context/
|   |   |-- layouts/
|   |   |-- pages/
|   |   |   |-- admin/
|   |   |   |-- auth/
|   |   |   |-- faculty/
|   |   |   |-- student/
|   |   |-- services/
|   |-- .env.example
|   |-- package.json
|   |-- tailwind.config.js
|   |-- vite.config.js
|-- server/
|   |-- app/
|   |   |-- core/
|   |   |-- routers/
|   |   |-- schemas/
|   |   |-- services/
|   |   |-- utils/
|   |-- scripts/
|   |   |-- curriculum_data.py
|   |   |-- seed.py
|   |-- tests/
|   |-- uploads/
|   |-- pytest.ini
|   |-- requirements.txt
|   |-- run_server.py
|-- backend/                (alternate standalone FastAPI implementation)
|-- frontend/               (alternate standalone React implementation)
```

---

## Key Features

1. **Structured Aptitude & Placement Curriculum:** Three core categories (**Quantitative Aptitude**, **Logical Reasoning**, and **Verbal Ability**) comprising 15 video-guided topics, worked examples, and progress tracking.
2. **Objective Skill Assessments:** Timed diagnostic assessments with server-side answer sanitization (correct answers are never exposed in client question payloads) and automated strength/weakness breakdowns.
3. **Transparent Readiness Formula:**
   $$\text{Overall Readiness} = (\text{Assessment Score} \times 0.40) + (\text{Activities Average} \times 0.40) + (\text{Module Progress} \times 0.20)$$
4. **Practical Challenges & Evaluation:** Students submit activity responses and attachments evaluated with criterion-based rubrics.
5. **Smart Recommendations & Learning Path:** Identifies lower-scoring competency areas and prioritizes targeted modules and practice.
6. **Student Profile & Official PDF Skill Portfolio:** Dedicated student profile workspace and ReportLab-generated PDF transcripts for placement verification.
7. **Gamification & Hall of Fame:** Idempotent points ledger (unique compound index preventing duplicate awards), achievement badges, streaks, and a leaderboard.
8. **Role-Based Dashboards & Administration:** Dedicated interfaces for Students (`/student/*`) and Admins (`/admin/*`), including user management, faculty assignments, module management, platform analytics, audit logs, and platform settings.

---

## Setup and Installation

### Prerequisites

- Python 3.12 or newer
- Node.js 18 or newer and npm
- MongoDB locally (`mongodb://localhost:27017`), or a MongoDB Atlas connection string (optional in development due to `mongomock-motor` fallback)

### Primary Application: `server/` and `client/`

#### 1. Backend Setup

From the repository root, create a Python virtual environment, install dependencies, and configure local environment variables:

```powershell
cd server
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
if (-not (Test-Path .env)) { Copy-Item ..\.env.example .env }
```

Edit `server/.env` and configure a strong `JWT_SECRET`, `MONGODB_URI`, and any local demo account passwords (`DEMO_ADMIN_PASSWORD`, `DEMO_FACULTY_PASSWORD`, `DEMO_STUDENT_PASSWORD`). Never commit `.env` files.

Start the backend API from `server/`:

```powershell
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

#### 2. Frontend Setup

In a second terminal from the repository root:

```powershell
cd client
npm ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm run dev -- --host 127.0.0.1 --port 5173
```

`VITE_API_URL` in `client/.env` points the Vite client to the backend API.

#### 3. One-Command Windows Launch

Once `server/.env`, `server/.venv`, `client/.env`, and `client/node_modules` are configured, you can start both services together from the repository root using:

```powershell
.\START.bat
```

(or `.\start-platform.ps1` / `.\start-platform.bat`).

#### 4. Tests and Production Build

```powershell
cd server
python -m pytest
cd ..\client
npm run build
```

---

### Environment Variables

| Variable | Used by | Purpose |
| :--- | :--- | :--- |
| `MONGODB_URI` | `server/`, `backend/` | MongoDB connection string |
| `MONGODB_DB_NAME` | `server/` | Main application database name |
| `DATABASE_NAME` | `backend/` | Alternate backend database name |
| `JWT_SECRET` | Both backends | Secret key for signing JWT tokens (keep private) |
| `ADMIN_SIGNUP_KEY` | `server/` | Optional private key for admin registration |
| `DEMO_ADMIN_PASSWORD` | `server/` | Local development admin seed password |
| `DEMO_FACULTY_PASSWORD` | `server/` | Local development faculty seed password |
| `DEMO_STUDENT_PASSWORD` | `server/` | Local development student seed password |
| `DEMO_PASSWORD` | `backend/` | Alternate backend seed password |
| `VITE_API_URL` | `client/`, `frontend/` | Backend API base URL for Vite |

Use the committed `.env.example` templates as references. Store real secrets only in local `.env` files excluded by `.gitignore`.

---

### Alternate Implementation: `backend/` and `frontend/`

These directories contain a separate FastAPI/PyMongo backend and React/Vite frontend.

#### Backend

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Configure `backend/.env`, seed the database, and start the API:

```powershell
python seed.py
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

#### Frontend

```powershell
cd frontend
npm ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm run dev -- --host 127.0.0.1 --port 5173
```

---

## API & Project Documentation

- [API_DOCS.md](API_DOCS.md) — Endpoint reference and request/response envelope formats
- [PROGRESS.md](PROGRESS.md) — Implementation checklist and milestones
