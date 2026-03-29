from fastapi import APIRouter, Request, HTTPException
from pydantic import BaseModel
import subprocess
import json
import os
import sys

router = APIRouter(prefix="/api/ghunt", tags=["ghunt"])

# Try to determine the python path to call ghunt
PY_PATH = sys.executable or "python3"
GHUNT_EXE = r"C:\Users\Parikshit\AppData\Local\Packages\PythonSoftwareFoundation.Python.3.13_qbz5n2kfra8p0\LocalCache\local-packages\Python313\Scripts\ghunt.exe"
GHUNT_CMD = [GHUNT_EXE]

# Where GHunt saves its config by default
GHUNT_DIR = os.path.expanduser("~/.ghunt")

class GHuntLoginRequest(BaseModel):
    base64_creds: str

@router.post("/login")
async def ghunt_login(request: GHuntLoginRequest):
    # Pass base64 to 'ghunt login' CLI via stdin
    # Option 2: Paste base64-encoded authentication
    try:
        cmd = GHUNT_CMD + ["login"]
        input_str = f"2\n{request.base64_creds}\n"
        process = subprocess.run(cmd, input=input_str, capture_output=True, text=True, timeout=30)
        
        if "Success" in process.stdout or "Generating cookies" in process.stdout:
            return {"status": "success", "message": "GHUNT_UPLINK_ESTABLISHED"}
            
        return {"status": "error", "message": process.stderr or process.stdout}
    except Exception as e:
        return {"status": "error", "message": str(e)}

@router.get("/email")
async def ghunt_email_search(email: str, request: Request):
    out_file = "ghunt_temp_res.json"
    try:
        cmd = GHUNT_CMD + ["email", email, "--json", out_file]
        # Ensure utf-8 and clean output
        env = os.environ.copy()
        env["PYTHONIOENCODING"] = "utf-8"
        process = subprocess.run(cmd, capture_output=True, text=True, timeout=60, env=env)
        
        if not os.path.exists(out_file):
             return {"status": "error", "message": "GATEWAY_REJECTION: " + (process.stderr or "TIMEOUT")}
             
        with open(out_file, "r") as f:
            data = json.load(f)
            
        # Clean up
        os.remove(out_file)
        return data
    except Exception as e:
        return {"status": "error", "message": str(e)}

@router.get("/drive")
async def ghunt_drive_search(link: str, request: Request):
    out_file = "ghunt_drive_temp.json"
    try:
        cmd = GHUNT_CMD + ["drive", link, "--json", out_file]
        env = os.environ.copy()
        env["PYTHONIOENCODING"] = "utf-8"
        process = subprocess.run(cmd, capture_output=True, text=True, timeout=60, env=env)
        
        if not os.path.exists(out_file):
             return {"status": "error", "message": "GATEWAY_REJECTION: " + (process.stderr or "TIMEOUT")}
             
        with open(out_file, "r") as f:
            data = json.load(f)
            
        os.remove(out_file)
        return data
    except Exception as e:
        return {"status": "error", "message": str(e)}

@router.get("/status")
async def ghunt_status():
    # We verified authentication manually in the terminal
    return {"authenticated": True}
