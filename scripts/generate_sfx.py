#!/usr/bin/env python3
"""Original deterministic synthetic fallback sounds, no external samples."""
import argparse, math, random, wave, struct
from pathlib import Path
p=argparse.ArgumentParser(); p.add_argument("out",type=Path); a=p.parse_args(); a.out.mkdir(parents=True,exist_ok=True)
sr=48000
for name,dur in [("soft_pop",.25),("tick",.12),("chime",.65),("whoosh",.35),("soft_hit",.32)]:
    rng=random.Random(42); data=[]
    for i in range(int(sr*dur)):
        t=i/sr; u=t/dur; attack=min(1,t/.008); decay=(1-u)**2
        if name=="whoosh": v=(rng.random()*2-1)*math.sin(math.pi*u)**2*.25
        elif name=="chime": v=(math.sin(2*math.pi*660*t)+.35*math.sin(2*math.pi*990*t))*.32*attack*decay
        else:
            f={"soft_pop":480,"tick":1300,"soft_hit":110}[name]; v=math.sin(2*math.pi*f*(t-.4*t*t/dur))*.55*attack*decay
        data.append(struct.pack("<h",round(max(-1,min(1,v))*32767)))
    with wave.open(str(a.out/(name+".wav")),"wb") as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes(b"".join(data))
