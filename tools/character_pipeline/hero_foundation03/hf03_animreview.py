"""HF03 animation review strips (side view = game view, plus optional 3/4).
blender -b <anim.blend> --python hf03_animreview.py -- <out_dir> [view_deg] [samples] [actions,comma]"""
import bpy, math, sys, os, json
import numpy as np
from mathutils import Vector

a = sys.argv[sys.argv.index("--") + 1:]
OUT = os.path.abspath(a[0]); os.makedirs(OUT, exist_ok=True)
VIEW = float(a[1]) if len(a) > 1 else -90.0
SAMPLES = int(a[2]) if len(a) > 2 else 8
ONLY = a[3].split(",") if len(a) > 3 else None
scene = bpy.context.scene
rig = bpy.data.objects["HeroRig_Blockout03"]; sword = bpy.data.objects["HF03_Sword"]
cam = bpy.data.objects["cam"]; lrig = bpy.data.objects["LightRig"]
info = json.loads(rig["hf03_actions"])
W, H = 300, 460
scene.render.resolution_x, scene.render.resolution_y = W, H
cam.data.ortho_scale = 2.5
ang = math.radians(VIEW)
cam.location = (6 * math.sin(ang), -6 * math.cos(ang), 1.0)
cam.rotation_euler = (math.radians(90), 0, ang)
lrig.rotation_euler = (0, 0, ang)
rows = []
for key, d in info.items():
    if ONLY and key not in ONLY:
        continue
    act = bpy.data.actions[d["action"]]
    rig.animation_data.action = act
    sword.hide_render = not d["sword"]
    n = d["frames"]
    frames = sorted(set(int(round(i * (n - 1) / max(SAMPLES - 1, 1))) for i in range(SAMPLES)))
    imgs = []
    for f in frames:
        scene.frame_set(f)
        p = os.path.join(OUT, f"_{key}_{f:02d}.png"); scene.render.filepath = p
        bpy.ops.render.render(write_still=True)
        im = bpy.data.images.load(p)
        imgs.append(np.array(im.pixels[:], dtype=np.float32).reshape(H, W, 4))
        bpy.data.images.remove(im); os.remove(p)
    while len(imgs) < SAMPLES:
        imgs.append(np.zeros((H, W, 4), dtype=np.float32) + np.array([0.01, 0.01, 0.012, 1]))
    rows.append(np.concatenate(imgs, axis=1))
    strip = rows[-1]
    im = bpy.data.images.new(key, width=strip.shape[1], height=strip.shape[0], alpha=True)
    im.pixels = strip.ravel(); im.filepath_raw = os.path.join(OUT, f"strip_{key}.png"); im.file_format = "PNG"; im.save()
print("DONE", len(rows))
