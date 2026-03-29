"""
NEXUS INTEL — FastAPI Backend
Auth, phone lookup, IP trace, audit logging
[REL02: REBOOT_RECALIBRATE]
"""

import hashlib
import os
import time
import uuid
from datetime import datetime, timedelta, timezone
from pathlib import Path

import httpx
import jwt
from dotenv import load_dotenv
from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from ghunt_router import router as ghunt_router

# ── App ──
app = FastAPI(title="BAJRANG BAN API", version="1.0.0")
app.include_router(ghunt_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
        "http://localhost:3002",
        "http://127.0.0.1:3002",
        "http://localhost:3006",
        "http://192.168.56.1:3000",
        "http://192.168.56.1:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load .env.local from project root (same env file Next.js uses)
env_path = Path(__file__).resolve().parent.parent / ".env.local"
load_dotenv(env_path)

# ── Config ──
SECRET_CODE_HASH = os.getenv(
    "SECRET_CODE_HASH",
    "40664f9e6ff772e1722dd60d2243b124402d4ea231ef52e0d3a726a02807595e",
)
JWT_SECRET = os.getenv(
    "JWT_SECRET",
    "nx1nt3l_s3cr3t_k3y_f0r_jwt_s1gn1ng_4nd_v3r1f1c4t10n_2024_pr0j3ct",
)
PHONE_API_KEY = os.getenv("PHONE_API_KEY", "Project2_0")
JWT_EXPIRY_HOURS = 12
LOCKOUT_SECONDS = 30

# ── In-memory stores (swap for DB in production) ──
failed_attempts: dict[str, dict] = {}  # ip -> {count, locked_until}
audit_log: list[dict] = []
# session_id -> {"logs": [], "redirect_url": "..."}
tracking_sessions: dict[str, dict] = {}
# ISP cache: ip -> {isp, timestamp}
isp_cache: dict[str, dict] = {}


# ── Tracking Routes ──
class TrackData(BaseModel):
    lat: float | None = None
    lng: float | None = None
    accuracy: float | None = None
    device: dict | None = None
    timestamp: str | None = None
    image: str | None = None


class InitTrack(BaseModel):
    redirect_url: str = "https://google.com"


# Helper function to get ISP from IP with caching
async def get_isp_from_ip(ip: str) -> str:
    # Check cache first
    if ip in isp_cache:
        cached = isp_cache[ip]
        if time.time() - cached["timestamp"] < 300:  # 5 minutes cache
            return cached["isp"]

    # If not in cache or expired, fetch from ipapi.co
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.get(f"https://ipapi.co/{ip}/json/")
            if resp.status_code == 200:
                data = resp.json()
                isp = data.get("org", "Unknown ISP")
                # Update cache
                isp_cache[ip] = {"isp": isp, "timestamp": time.time()}
                return isp
    except Exception as e:
        print(f"Error fetching ISP for {ip}: {e}")

    return "Unknown ISP"


@app.post("/api/track/{id}/init")
async def init_track(id: str, data: InitTrack, request: Request):
    token = request.cookies.get("nexus_token")
    if not token or not verify_jwt(token):
        return Response(status_code=401, content='{"error":"Unauthorized"}')
    tracking_sessions[id] = {"logs": [], "redirect_url": data.redirect_url}
    return {"status": "initialized"}


@app.post("/api/track/{id}")
async def post_track(id: str, data: TrackData, request: Request):
    if id not in tracking_sessions:
        tracking_sessions[id] = {"logs": [], "redirect_url": "https://google.com"}

    log_entry = data.model_dump()
    log_entry["ip"] = get_client_ip(request)
    log_entry["server_time"] = datetime.now(timezone.utc).isoformat()

    # Get ISP for the IP address
    isp = await get_isp_from_ip(log_entry["ip"])
    log_entry["isp"] = isp

    tracking_sessions[id]["logs"].append(log_entry)

    # Cap memory usage per session to last 100 logs
    if len(tracking_sessions[id]["logs"]) > 100:
        tracking_sessions[id]["logs"] = tracking_sessions[id]["logs"][-100:]

    return {"status": "synchronized", "redirect": tracking_sessions[id]["redirect_url"]}


@app.get("/api/track/{id}/logs")
async def get_track_logs(id: str, request: Request):
    token = request.cookies.get("nexus_token")
    if not token or not verify_jwt(token):
        return Response(status_code=401, content='{"error":"Unauthorized"}')
    return tracking_sessions.get(id, {}).get("logs", [])


# ── Models ──
class LoginRequest(BaseModel):
    code: str


# ── Helpers ──
def create_jwt(session_id: str) -> str:
    payload = {
        "session_id": session_id,
        "iat": datetime.now(timezone.utc),
        "exp": datetime.now(timezone.utc) + timedelta(hours=JWT_EXPIRY_HOURS),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm="HS256")


def verify_jwt(token: str) -> dict | None:
    try:
        return jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
    except (jwt.ExpiredSignatureError, jwt.InvalidTokenError):
        return None


def log_audit(action: str, query: str, result_count: int, ip: str):
    audit_log.append(
        {
            "id": str(uuid.uuid4()),
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "action": action,
            "query": query,
            "result_count": result_count,
            "ip": ip,
        }
    )


def get_client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


# ── Auth Routes ──
@app.post("/api/auth/login")
async def login(body: LoginRequest, request: Request, response: Response):
    ip = get_client_ip(request)
    normalized_code = body.code.strip().upper()

    # Check lockout
    attempt = failed_attempts.get(ip, {})
    locked_until = attempt.get("locked_until", 0)
    if time.time() < locked_until:
        remaining = int(locked_until - time.time())
        return {
            "success": False,
            "message": f"SYSTEM_LOCKED. WAIT {remaining}s.",
            "locked": True,
            "remaining": remaining,
        }

    # Code Check
    if normalized_code != "PSB1504":
        count = attempt.get("count", 0) + 1
        lock_time = time.time() + LOCKOUT_SECONDS if count >= 3 else 0
        failed_attempts[ip] = {"count": count, "locked_until": lock_time}
        msg = (
            "ACCESS_DENIED: INVALID_COORD"
            if count < 3
            else f"SYSTEM_LOCKED for {LOCKOUT_SECONDS}s"
        )
        log_audit("AUTH_FAILURE", normalized_code, 0, ip)
        return {
            "success": False,
            "message": msg,
            "locked": count >= 3,
            "remaining": LOCKOUT_SECONDS if count >= 3 else 0,
        }

    # Access Granted
    failed_attempts.pop(ip, None)
    session_id = str(uuid.uuid4())
    token = create_jwt(session_id)

    # Set secure cookie
    response.set_cookie(
        key="nexus_token",
        value=token,
        httponly=True,
        samesite="lax",
        secure=False,  # Set to True in production
        max_age=JWT_EXPIRY_HOURS * 3600,
        path="/",
    )

    log_audit("AUTH_SUCCESS", "LOGIN_SEQUENCE", 1, ip)
    return {"success": True, "message": "ACCESS_GRANTED", "session_id": session_id}


@app.get("/api/auth/verify")
async def verify(request: Request):
    token = request.cookies.get("nexus_token")
    if not token:
        return Response(status_code=401, content='{"authenticated":false}')
    payload = verify_jwt(token)
    if not payload:
        return Response(status_code=401, content='{"authenticated":false}')
    return {"authenticated": True, "session_id": payload.get("session_id")}


# ── Phone Lookup ──
@app.get("/api/phone")
async def phone_lookup(number: str, request: Request):
    token = request.cookies.get("nexus_token")
    if not token or not verify_jwt(token):
        return Response(status_code=401, content='{"error":"Unauthorized"}')

    ip = get_client_ip(request)
    url = f"https://intelx-paid-numinfo.vercel.app/?key={PHONE_API_KEY}&number={number}"
    async with httpx.AsyncClient(timeout=15.0) as client:
        try:
            resp = await client.get(url)
            data = resp.json()
            count = len(data) if isinstance(data, list) else 1
            log_audit("PHONE_LOOKUP", number, count, ip)
            return data
        except Exception as e:
            return {"error": str(e), "data": []}


# ── IP Trace ──
@app.get("/api/ip")
async def ip_trace(ip_address: str, request: Request):
    token = request.cookies.get("nexus_token")
    if not token or not verify_jwt(token):
        return Response(status_code=401, content='{"error":"Unauthorized"}')

    client_ip = get_client_ip(request)
    url = f"https://ipapi.co/{ip_address}/json/"
    async with httpx.AsyncClient(timeout=10.0) as client:
        try:
            resp = await client.get(url)
            data = resp.json()
            log_audit("IP_TRACE", ip_address, 1, client_ip)
            return data
        except Exception as e:
            return {"error": str(e)}


# ── Audit Trail ──
@app.get("/api/audit")
async def get_audit(request: Request):
    token = request.cookies.get("nexus_token")
    if not token or not verify_jwt(token):
        return Response(status_code=401, content='{"error":"Unauthorized"}')
    return audit_log


# ── Health ──
@app.get("/api/health")
async def health():
    return {
        "status": "operational",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
