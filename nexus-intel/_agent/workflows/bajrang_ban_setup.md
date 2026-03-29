---
description: How to setup and run the Bajrang Ban project
---

# 🕉️ Bajrang Ban Intelligence Suite — Operational Workflow

This workflow guides you through the process of setting up and running both the FastAPI backend and the Next.js frontend for the Bajrang Ban intelligence platform.

## 1. Prerequisites
- **Node.js 18+** & **npm**
- **Python 3.10+** (with `pip`)
- Standard system utilities (`netstat` for debugging port conflicts)

## 2. Installation and Environment Setup

### Frontend Installation
1. Navigate to the `nexus-intel` directory.
2. Install dependencies:
   ```bash
   npm install
   ```

### Backend Installation
1. Navigate to the `nexus-intel` directory.
2. Ensure you have the virtual environment created:
   ```bash
   python -m venv .venv
   ```
3. Update its core packages:
   ```bash
   .\.venv\Scripts\python.exe -m pip install fastapi uvicorn httpx PyJWT pydantic python-dotenv
   ```
4. Ensure an empty `__init__.py` exists in the `backend/` folder to enable modular imports.

### Configuration
1. Open `.env.local` in the project root.
2. **Access Code**: The `SECRET_CODE_HASH` for `NEXUS2024` is pre-configured.
3. **Backend URL**: Set `NEXT_PUBLIC_API_URL=http://localhost:8005` (updated to avoid Splunk port conflict on 8000).

---

## 3. Running the Project

You must start both the backend and frontend services for the project to function.

### // turbo
### Step 1: Start the FastAPI Backend
Start the backend first so the frontend proxy has a destination.
```bash
.\.venv\Scripts\python.exe -m uvicorn backend.main:app --port 8005 --reload
```
*The backend handles authentication, phone lookups, IP tracing, and audit logs.*

### // turbo
### Step 2: Start the Next.js Frontend
In a separate terminal:
```bash
npm run dev
```
*The frontend will run at [http://localhost:3000](http://localhost:3000) and automatically proxy all `/api` calls to the backend on port 8005.*

---

## 4. Using the System
1. Open your browser to [http://localhost:3000](http://localhost:3000).
2. Enter the access code: **`NEXUS2024`**.
3. Once authenticated:
   - Use the **PHONE** panel for number intelligence.
   - Use **IP TRACE** for geolocation.
   - Monitor the **LIVE FEED** for real-time signal data.
   - Review **AUDIT** for account activity history.
