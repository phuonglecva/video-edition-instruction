#!/usr/bin/env python3
"""Technical probe; not full creative QA."""
import argparse,json,subprocess,re
p=argparse.ArgumentParser();p.add_argument("video");a=p.parse_args()
def run(args):return subprocess.run(args,capture_output=True,text=True)
probe=run(["ffprobe","-v","error","-show_streams","-show_format","-of","json",a.video])
if probe.returncode:raise SystemExit(probe.stderr)
meta=json.loads(probe.stdout);streams=meta.get("streams",[])
v=next((s for s in streams if s.get("codec_type")=="video"),{})
au=next((s for s in streams if s.get("codec_type")=="audio"),{})
decode=run(["ffmpeg","-v","error","-i",a.video,"-f","null","-"])
loud=run(["ffmpeg","-hide_banner","-i",a.video,"-vn","-af","ebur128=peak=true","-f","null","-"]) if au else None
summary=loud.stderr.rsplit("Summary:",1)[-1] if loud else ""
def val(pattern):
 m=re.search(pattern,summary);return float(m.group(1)) if m else None
i=val(r"I:\s*(-?\d+(?:\.\d+)?)\s*LUFS");peak=val(r"Peak:\s*(-?\d+(?:\.\d+)?)\s*dB")
checks={"decode":"PASS" if decode.returncode==0 and not decode.stderr.strip() else "FAIL","dimensions":"PASS" if (v.get("width"),v.get("height"))==(1080,1920) else "FAIL","codecs":"PASS" if v.get("codec_name")=="h264" and au.get("codec_name")=="aac" else "FAIL","loudness":"NOT_RUN" if i is None else ("PASS" if -16<=i<=-14 else "FAIL"),"true_peak":"NOT_RUN" if peak is None else ("PASS" if peak<=-1 else "FAIL"),"story":"NOT_RUN","caption_sync":"NOT_RUN","privacy":"NOT_RUN","visual_review":"NOT_RUN","audio_review":"NOT_RUN"}
print(json.dumps({"checks":checks,"lufs_i":i,"true_peak":peak,"duration":meta.get("format",{}).get("duration"),"release":"HOLD"},indent=2))
