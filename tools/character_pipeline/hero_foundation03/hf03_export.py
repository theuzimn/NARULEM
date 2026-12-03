"""NARULEM HF03 - Blender -> 2D sprite export proof of concept (Claude Code, 2026-12-03).

blender -b <hero_foundation03_anim.blend> --python hf03_export.py -- <out_dir>

Contract (same as Foundation01 / motion-v4 Library exports): side view facing right, orthographic,
render 256x320 -> 64x80 nearest (4x), pivot (32,76) at the feet, alpha binary, one global palette (<=32),
one strip per animation (frames*64 x 80), JSON with the 15 joints the Animation Lab loader validates.
Sword actions need more room: preview cell 144x128, pivot (72,124), same pixel scale (not Library-loadable).
Also writes animated GIF previews (1x and 0.5x, 4x zoom) with a small built-in GIF encoder.
"""
import bpy, math, sys, os, json, hashlib, struct
import numpy as np
from mathutils import Vector

OUT = os.path.abspath(sys.argv[sys.argv.index("--") + 1]); os.makedirs(OUT, exist_ok=True)
FR = os.path.join(OUT, "frames_raw"); os.makedirs(FR, exist_ok=True)
scene = bpy.context.scene
rig = bpy.data.objects["HeroRig_Blockout03"]; body = bpy.data.objects["HeroBody_Blockout03"]
sword = bpy.data.objects["HF03_Sword"]; cam = bpy.data.objects["cam"]
for o in scene.objects:
    if o.type == "LIGHT":
        o.hide_render = True
INFO = json.loads(rig["hf03_actions"])
PX = 0.007375 * 4            # metres per sprite pixel (ortho 2.36 over 320 render px, /4)

# export plan: key -> (catalog-like id, destination, step, fps, cell)
PLAN = {
    "idle": ("ART_idle_hf03", "idle", 2, 12, "S"), "walk": ("ART_walk_hf03", "walk", 1, 24, "S"),
    "run": ("ART_run_hf03", "run", 1, 24, "S"), "run_start": ("ART_run_start_hf03", "run_start", 1, 24, "S"),
    "run_stop": ("ART_run_stop_hf03", "run_stop", 1, 24, "S"), "jump": ("ART_jump_hf03", "jump", 1, 24, "S"),
    "land": ("ART_land_hf03", "land", 1, 24, "S"), "dodge": ("ART_dodge_roll_hf03", "dodge", 1, 24, "S"),
    "combat_stance": ("ART_combat_stance_sword_hf03", "stance", 2, 12, "W"),
    "sword_attack": ("ART_sword_attack_hf03", "attack", 1, 24, "W"),
}
CELLS = {"S": (64, 80, (32, 76)), "W": (144, 128, (72, 124))}

# ------------------------------------------------------------------ cel material (pixel-friendly bands)
def cel_material(name, ramp):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    dif = nt.nodes.new("ShaderNodeBsdfDiffuse")
    s2r = nt.nodes.new("ShaderNodeShaderToRGB")
    cr = nt.nodes.new("ShaderNodeValToRGB"); cr.color_ramp.interpolation = "CONSTANT"
    els = cr.color_ramp.elements
    while len(els) > 1:
        els.remove(els[-1])
    els[0].position = 0.0; els[0].color = ramp[0][1]
    for pos, col in ramp[1:]:
        e = els.new(pos); e.color = col
    em = nt.nodes.new("ShaderNodeEmission")
    nt.links.new(dif.outputs[0], s2r.inputs[0]); nt.links.new(s2r.outputs[0], cr.inputs[0])
    nt.links.new(cr.outputs[0], em.inputs[0]); nt.links.new(em.outputs[0], out.inputs[0])
    return m


def srgb(r, g, b):
    return tuple(((c / 255) ** 2.2) for c in (r, g, b)) + (1.0,)


SKIN = cel_material("hf03_cel_body", [(0.0, srgb(92, 74, 70)), (0.12, srgb(140, 112, 100)), (0.35, srgb(186, 150, 128)),
                                      (0.65, srgb(222, 188, 160))])
STEEL = cel_material("hf03_cel_steel", [(0.0, srgb(70, 78, 92)), (0.2, srgb(120, 130, 146)), (0.5, srgb(176, 186, 198)),
                                        (0.8, srgb(232, 236, 240))])
body.data.materials.clear(); body.data.materials.append(SKIN)
sword.data.materials.clear(); sword.data.materials.append(STEEL)
sun = bpy.data.lights.new("cel_sun", "SUN"); sun.energy = 3.2; sun.angle = 0.02
so = bpy.data.objects.new("cel_sun", sun); scene.collection.objects.link(so)
so.rotation_euler = (math.radians(40), 0, math.radians(-135))    # light from the camera side, front-top
scene.world.node_tree.nodes["Background"].inputs[1].default_value = 0.0
scene.render.film_transparent = True
for eng in ("BLENDER_EEVEE", "BLENDER_EEVEE_NEXT"):
    try:
        scene.render.engine = eng; break
    except TypeError:
        pass
scene.view_settings.view_transform = "Standard"
try:
    scene.render.filter_size = 0.01
except Exception:
    pass
cam.data.type = "ORTHO"
cam.rotation_euler = (math.radians(90), 0, math.radians(-90))     # from -X: character faces right


def setup_cell(kind):
    w, h, (px, py) = CELLS[kind]
    scene.render.resolution_x, scene.render.resolution_y = w * 4, h * 4
    cam.data.ortho_scale = max(w, h) * 4 * PX / 4
    cam.location = (-6.0, 0.0, (py - h / 2) * PX)
    cam.location.y = (w / 2 - px) * PX * -1 * -1


def project(p, kind):
    w, h, (px, py) = CELLS[kind]
    return [round(px + (-p.y) / PX, 3), round(py - p.z / PX, 3)]


JOINTS = {"pelvis": ("pelvis", "head"), "chest": ("spine_04", "head"), "head": ("head", "head"),
          "shoulderL": ("upper_arm.L", "head"), "elbowL": ("forearm.L", "head"), "handL": ("hand.L", "head"),
          "hipL": ("thigh.L", "head"), "kneeL": ("shin.L", "head"), "footL": ("foot.L", "head"),
          "shoulderR": ("upper_arm.R", "head"), "elbowR": ("forearm.R", "head"), "handR": ("hand.R", "head"),
          "hipR": ("thigh.R", "head"), "kneeR": ("shin.R", "head"), "footR": ("foot.R", "head")}

raw = {}
meta = {}
for key, (aid, dest, step, fps, kind) in PLAN.items():
    d = INFO[key]
    rig.animation_data.action = bpy.data.actions[d["action"]]
    sword.hide_render = not d["sword"]
    setup_cell(kind)
    frames = list(range(0, d["frames"], step))
    imgs, joints = [], []
    for f in frames:
        scene.frame_set(f)
        p = os.path.join(FR, f"{key}_{f:02d}.png"); scene.render.filepath = p
        bpy.ops.render.render(write_still=True)
        im = bpy.data.images.load(p)
        W4, H4 = im.size
        a = np.array(im.pixels[:], dtype=np.float32).reshape(H4, W4, 4)[::-1]
        bpy.data.images.remove(im)
        imgs.append(a)
        J = {}
        for jn, (bn, end) in JOINTS.items():
            pb = rig.pose.bones[bn]
            J[jn] = project(rig.matrix_world @ (pb.head if end == "head" else pb.tail), kind)
        joints.append(J)
    raw[key] = imgs
    meta[key] = {"id": aid, "destinationId": dest, "frames": len(frames), "fps": fps, "loop": d["loop"], "cell": kind,
                 "sourceFrames": frames, "joints": joints, "sword": d["sword"]}


# ------------------------------------------------------------------ downsample, palette, outline
def down(a):                       # nearest: sample the centre of every 4x4 block
    return a[2::4, 2::4]


small = {k: [down(a) for a in v] for k, v in raw.items()}
pix = np.concatenate([s[s[..., 3] > 0.5][:, :3] for v in small.values() for s in v], axis=0)
rng = np.random.default_rng(7)
sample = pix[rng.choice(len(pix), size=min(len(pix), 60000), replace=False)]
K = 30
cent = sample[rng.choice(len(sample), K, replace=False)]
for _ in range(25):
    dist = ((sample[:, None, :] - cent[None, :, :]) ** 2).sum(-1)
    lab = dist.argmin(1)
    for k in range(K):
        sel = sample[lab == k]
        if len(sel):
            cent[k] = sel.mean(0)
OUTLINE = np.array([22, 19, 28], dtype=np.float32) / 255.0
palette = np.vstack([np.round(cent * 255) / 255, OUTLINE[None]])
palette = np.unique(np.round(palette * 255).astype(np.uint8), axis=0).astype(np.float32) / 255.0
outline_idx = int(np.argmin(((palette - OUTLINE) ** 2).sum(1)))


def quantize(s):
    h, w = s.shape[:2]
    alpha = s[..., 3] > 0.5
    rgb = s[..., :3].reshape(-1, 3)
    idx = ((rgb[:, None, :] - palette[None]) ** 2).sum(-1).argmin(1).reshape(h, w)
    out = np.full((h, w), -1, dtype=np.int16)
    out[alpha] = idx[alpha]
    # 1px outline outside the silhouette (4-neighbourhood)
    grow = np.zeros_like(alpha)
    grow[1:, :] |= alpha[:-1, :]; grow[:-1, :] |= alpha[1:, :]; grow[:, 1:] |= alpha[:, :-1]; grow[:, :-1] |= alpha[:, 1:]
    out[grow & ~alpha] = outline_idx
    return out


qframes = {k: [quantize(s) for s in v] for k, v in small.items()}


def to_rgba(q):
    h, w = q.shape
    img = np.zeros((h, w, 4), dtype=np.float32)
    m = q >= 0
    img[m, :3] = palette[q[m]]; img[m, 3] = 1.0
    return img


def save_png(arr_top_first, path):
    h, w = arr_top_first.shape[:2]
    im = bpy.data.images.new(os.path.basename(path), width=w, height=h, alpha=True)
    im.pixels = arr_top_first[::-1].astype(np.float32).ravel()
    im.filepath_raw = path; im.file_format = "PNG"; im.save()
    bpy.data.images.remove(im)
    return hashlib.sha256(open(path, "rb").read()).hexdigest()


# ------------------------------------------------------------------ GIF encoder (GIF89a, LZW)
def lzw(indices, min_code=5):
    clear, eoi = 1 << min_code, (1 << min_code) + 1
    out, bits, nbits = bytearray(), 0, 0
    size = min_code + 1
    table = {bytes([i]): i for i in range(clear)}
    nxt = eoi + 1

    def emit(code):
        nonlocal bits, nbits
        bits |= code << nbits; nbits += size
        while nbits >= 8:
            out.append(bits & 255); bits >>= 8; nbits -= 8
    emit(clear)
    w = b""
    for c in indices:
        wc = w + bytes([c])
        if wc in table:
            w = wc
        else:
            emit(table[w])
            if nxt < 4096:
                table[wc] = nxt; nxt += 1
                if nxt > (1 << size) and size < 12:
                    size += 1
            else:
                emit(clear); table = {bytes([i]): i for i in range(clear)}; nxt = eoi + 1; size = min_code + 1
            w = bytes([c])
    if w:
        emit(table[w])
    emit(eoi)
    if nbits:
        out.append(bits & 255)
    return bytes(out)


def write_gif(path, frames_q, delay_cs, zoom=4, bg=(18, 18, 24)):
    pal = [tuple(int(c * 255) for c in p) for p in palette] + [bg]
    bg_i = len(pal) - 1
    while len(pal) < 32:
        pal.append((0, 0, 0))
    h, w = frames_q[0].shape
    W_, H_ = w * zoom, h * zoom
    data = bytearray(b"GIF89a" + struct.pack("<HHBBB", W_, H_, 0xF4, bg_i, 0))
    for c in pal[:32]:
        data += bytes(c)
    data += b"\x21\xFF\x0BNETSCAPE2.0\x03\x01\x00\x00\x00"
    for q in frames_q:
        frame = np.where(q >= 0, q, bg_i).astype(np.uint8)
        frame = np.repeat(np.repeat(frame, zoom, axis=0), zoom, axis=1)
        data += b"\x21\xF9\x04\x04" + struct.pack("<H", delay_cs) + b"\x00\x00"
        data += b"\x2C" + struct.pack("<HHHHB", 0, 0, W_, H_, 0)
        comp = lzw(frame.ravel().tolist(), 5)
        data += b"\x05"
        for i in range(0, len(comp), 255):
            chunk = comp[i:i + 255]; data += bytes([len(chunk)]) + chunk
        data += b"\x00"
    data += b"\x3B"
    open(path, "wb").write(bytes(data))


# ------------------------------------------------------------------ write strips, manifests, previews
ATLAS = os.path.join(OUT, "sprites"); os.makedirs(ATLAS, exist_ok=True)
GIFS = os.path.join(OUT, "previews"); os.makedirs(GIFS, exist_ok=True)
manifest = {"version": "art-hero-foundation03", "status": "CANDIDATE (aesthetic approval pending)", "frameWidth": 64,
            "frameHeight": 80, "pivot": [32, 76], "palette": [[int(round(c * 255)) for c in p] for p in palette],
            "pixelScaleMetres": PX, "camera": "orthographic, side view from -X, character faces right",
            "outline": "1px outside silhouette, palette index %d" % outline_idx, "animations": {}}
for key, qs in qframes.items():
    m = meta[key]; w, h, piv = CELLS[m["cell"]]
    strip = np.concatenate([to_rgba(q) for q in qs], axis=1)
    png = os.path.join(ATLAS, f"{m['id']}.png")
    sha = save_png(strip, png)
    entry = {"id": m["id"], "destinationId": m["destinationId"], "frames": m["frames"], "fps": m["fps"], "loop": m["loop"],
             "baseline": m["destinationId"] if m["destinationId"] in ("idle", "walk", "run") else None,
             "status": "BLOCKOUT", "versionLabel": "HERO FOUNDATION 03", "frameWidth": w, "frameHeight": h,
             "columns": m["frames"], "pivot": list(piv), "image": os.path.basename(png), "filter": "nearest",
             "atlasSha256": sha, "joints": m["joints"], "sourceAction": INFO[key]["action"],
             "sourceFrames": m["sourceFrames"],
             "libraryLoaderCompatible": (w, h) == (64, 80),
             "rootMotion": "In-place visual; gameplay displacement stays authoritative"}
    json.dump(entry, open(os.path.join(ATLAS, f"{m['id']}.json"), "w"), indent=1)
    manifest["animations"][m["id"]] = {k: entry[k] for k in ("frames", "fps", "loop", "frameWidth", "frameHeight", "pivot",
                                                             "image", "atlasSha256", "libraryLoaderCompatible", "status")}
    delay = max(2, round(100 / m["fps"]))
    write_gif(os.path.join(GIFS, f"{key}_1x.gif"), qs, delay)
    write_gif(os.path.join(GIFS, f"{key}_05x.gif"), qs, delay * 2)
    # clipping check: silhouette touching the cell border means the cell is too small
    touches = sum(int((q[0] >= 0).any() or (q[-1] >= 0).any() or (q[:, 0] >= 0).any() or (q[:, -1] >= 0).any()) for q in qs)
    manifest["animations"][m["id"]]["framesTouchingBorder"] = touches
json.dump(manifest, open(os.path.join(OUT, "manifest.json"), "w"), indent=1)
print("EXPORT", json.dumps({k: (v["frames"], v["framesTouchingBorder"]) for k, v in manifest["animations"].items()}),
      "palette", len(palette))
