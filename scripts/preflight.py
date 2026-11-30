#!/usr/bin/env python3
"""Probe only; no installation or network."""
import argparse, json, os, shutil, subprocess, tempfile
from pathlib import Path
p=argparse.ArgumentParser(); p.add_argument("--source",action="append",default=[]); a=p.parse_args()
def probe(cmd):
    try:
        x=subprocess.run(cmd,capture_output=True,text=True,timeout=10)
        return {"ok":x.returncode==0,"version":(x.stdout or x.stderr).splitlines()[0][:300] if (x.stdout or x.stderr) else ""}
    except Exception as e: return {"ok":False,"reason":str(e)}
tools={k:probe(v) for k,v in {"ffmpeg":["ffmpeg","-version"],"ffprobe":["ffprobe","-version"],"node":["node","--version"],"npm":["npm","--version"],"python":["python3","--version"]}.items()}
print(json.dumps({"tools":tools,"chromium":next((shutil.which(x) for x in ["chromium","chromium-browser","google-chrome"] if shutil.which(x)),None),"cpu":os.cpu_count(),"free_disk_bytes":shutil.disk_usage(tempfile.gettempdir()).free,"sources":[{"path":s,"readable":Path(s).is_file() and os.access(s,os.R_OK)} for s in a.source],"network":"NOT_TESTED","gpu":"NOT_REQUIRED","voice_api":"NOT_TESTED"},indent=2))
