"""Measure per-row silhouette spans of the 4 figures in image(6).png (run inside Blender for numpy/PNG IO).
blender -b --factory-startup --python measure_reference.py -- <ref.png> <out.json> <debug.png>"""
import bpy, sys, json
import numpy as np

ref, out_json, dbg = sys.argv[sys.argv.index("--") + 1:][:3]
img = bpy.data.images.load(ref)
w, h = img.size
px = np.array(img.pixels[:], dtype=np.float32).reshape(h, w, 4)[::-1]  # row 0 = top
lum = px[..., :3].mean(axis=2)
mask = lum > 0.16
# ignore UI: top bar, bottom taskbar, left thumbnails strip
mask[:14] = False
mask[960:] = False
mask[:, :20] = False

cols = mask.sum(axis=0)
# figure column ranges (found from column occupancy gaps)
ranges, inside, start = [], False, 0
for x in range(w):
    on = cols[x] > 25
    if on and not inside:
        inside, start = True, x
    elif not on and inside:
        inside = False
        if x - start > 60:
            ranges.append((start, x))
if inside:
    ranges.append((start, w))
print("FIGURE_RANGES", ranges)

data = {"size": [w, h], "figures": []}
for (x0, x1) in ranges:
    rows = {}
    sub = mask[:, x0:x1]
    ys = np.where(sub.any(axis=1))[0]
    top, bot = int(ys.min()), int(ys.max())
    for y in range(top, bot + 1):
        r = sub[y]
        segs, inside = [], False
        for x in range(len(r)):
            if r[x] and not inside:
                inside, s0 = True, x
            elif not r[x] and inside:
                inside = False
                if x - s0 > 2:
                    segs.append([s0 + x0, x + x0])
        if inside:
            segs.append([s0 + x0, len(r) + x0])
        rows[y] = segs
    data["figures"].append({"x": [x0, x1], "top": top, "bottom": bot, "rows": rows})
json.dump(data, open(out_json, "w"))

# debug: mask image
dm = np.zeros((h, w, 4), dtype=np.float32)
dm[..., 3] = 1
dm[mask] = (1, 1, 1, 1)
d = bpy.data.images.new("dbg", width=w, height=h)
d.pixels = dm[::-1].ravel()
d.filepath_raw = dbg
d.file_format = "PNG"
d.save()
