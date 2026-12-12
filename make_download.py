#!/usr/bin/env python3
"""Split a big video into base64 text pieces + manifest.json for the download template.
Usage: python3 make_download.py VIDEO OUTDIR --badge P2 --heading "Are We Living in a Simulation? Part 2" \
         [--kicker "Master file"] [--sub "Lossless download"] [--spec "Audio=AAC-LC 384k, -14 LUFS"]...
--spec KEY=VALUE overrides or adds a spec card (Length, Video, Audio, Size are auto-filled by ffprobe)."""
import argparse, base64, hashlib, json, os, subprocess, sys
ap = argparse.ArgumentParser()
ap.add_argument("video"); ap.add_argument("outdir")
ap.add_argument("--badge", default="MP4"); ap.add_argument("--heading", required=True)
ap.add_argument("--kicker", default="Master file"); ap.add_argument("--sub", default="Lossless download")
ap.add_argument("--spec", action="append", default=[]); ap.add_argument("--piece", type=int, default=11_000_000)
a = ap.parse_args()
data = open(a.video, "rb").read(); size = len(data)
sha = hashlib.sha256(data).hexdigest()
os.makedirs(os.path.join(a.outdir, "chunks"), exist_ok=True)
n = 0
for i in range(0, size, a.piece):
    open(os.path.join(a.outdir, "chunks", f"p{n}.txt"), "w").write(base64.b64encode(data[i:i+a.piece]).decode()); n += 1
pr = json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",a.video]))
v = next(s for s in pr["streams"] if s["codec_type"]=="video"); au = next((s for s in pr["streams"] if s["codec_type"]=="audio"), None)
fr = eval(v["r_frame_rate"]); dur = float(pr["format"]["duration"]); m, s = divmod(dur, 60)
specs = {
 "Length": f"{int(m)}:{s:04.1f}",
 "Video": f'{v["width"]}×{v["height"]}, {fr:g} fps, {v["codec_name"].upper()}, {int(pr["format"]["bit_rate"])/1e6:.1f} Mbps total',
 "Audio": f'{au["codec_name"].upper()}, {int(au["sample_rate"])//1000} kHz' if au else "none",
}
for kv in a.spec:
    k, _, val = kv.partition("="); specs[k.strip()] = val.strip()
man = {"filename": os.path.basename(a.video), "size": size, "sha256": sha, "pieces": n, "mime": "video/mp4",
       "badge": a.badge, "heading": a.heading, "kicker": a.kicker, "sub": a.sub,
       "specs": [{"label": k, "value": v} for k, v in specs.items()]}
json.dump(man, open(os.path.join(a.outdir, "manifest.json"), "w"), indent=1, ensure_ascii=False)
print(f"{n} pieces, {size} bytes, sha256 {sha}")
