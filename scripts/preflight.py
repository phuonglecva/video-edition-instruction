#!/usr/bin/env python3
"""Fast, read-only local capability probe. It does not install packages."""
import argparse
import json
import os
import shutil
import subprocess
import tempfile
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument("--source", action="append", default=[])
args = parser.parse_args()

def probe(command):
    try:
        result = subprocess.run(command, capture_output=True, text=True, timeout=6)
        lines = (result.stdout or result.stderr).splitlines()
        return {"ok": result.returncode == 0, "detail": lines[0][:240] if lines else ""}
    except (OSError, subprocess.TimeoutExpired) as error:
        return {"ok": False, "detail": str(error)}

browser = next((shutil.which(name) for name in ("chromium", "chromium-browser", "google-chrome") if shutil.which(name)), None)
result = {
    "tools": {name: probe(command) for name, command in {
        "node": ["node", "--version"],
        "npm": ["npm", "--version"],
        "python": ["python3", "--version"],
    }.items()},
    "browser": {"path": browser, **(probe([browser, "--version"]) if browser else {"ok": False, "detail": "not found"})},
    "cpu": os.cpu_count(),
    "free_disk_bytes": shutil.disk_usage(tempfile.gettempdir()).free,
    "sources": [{"path": source, "readable": Path(source).is_file() and os.access(source, os.R_OK)} for source in args.source],
    "network": "NOT_TESTED",
    "webcodecs": "NOT_TESTED",
    "voice_api": "NOT_TESTED",
}
print(json.dumps(result, indent=2))
