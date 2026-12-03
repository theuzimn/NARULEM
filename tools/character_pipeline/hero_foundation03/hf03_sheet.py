"""Zoomed (nearest) review sheet of all exported strips. blender -b --python hf03_sheet.py -- <export_dir> <zoom> <out.png> [ids]"""
import bpy, sys, os, json
import numpy as np
a = sys.argv[sys.argv.index("--") + 1:]
EXP, Z, OUTP = a[0], int(a[1]), a[2]
ONLY = a[3].split(",") if len(a) > 3 else None
man = json.load(open(os.path.join(EXP, "manifest.json")))
rows = []
maxw = 0
for aid, m in man["animations"].items():
    if ONLY and aid not in ONLY:
        continue
    im = bpy.data.images.load(os.path.join(EXP, "sprites", m["image"]))
    w, h = im.size
    arr = np.array(im.pixels[:], dtype=np.float32).reshape(h, w, 4)
    bg = np.zeros_like(arr); bg[...] = (0.10, 0.10, 0.13, 1)
    # checker cell borders to show frames
    for k in range(0, w, m["frameWidth"]):
        bg[:, k] = (0.16, 0.16, 0.2, 1)
    arr = np.where(arr[..., 3:4] > 0.5, arr, bg)
    arr = np.repeat(np.repeat(arr, Z, 0), Z, 1)
    rows.append(arr); maxw = max(maxw, arr.shape[1])
out = []
for r in rows[::-1]:
    pad = np.zeros((r.shape[0], maxw - r.shape[1], 4), dtype=np.float32); pad[...] = (0.06, 0.06, 0.08, 1)
    out.append(np.concatenate([r, pad], 1))
    sep = np.zeros((6, maxw, 4), dtype=np.float32); sep[...] = (0.3, 0.25, 0.1, 1); out.append(sep)
s = np.concatenate(out, 0)
img = bpy.data.images.new("s", width=s.shape[1], height=s.shape[0], alpha=True)
img.pixels = s.ravel(); img.filepath_raw = OUTP; img.file_format = "PNG"; img.save()
print("SHEET", s.shape)
