"""NARULEM HF03 - review renders + extreme deformation tests (Claude Code, 2026-12-03).
blender -b <hero_foundation03.blend> --python hf03_review.py -- <out_dir>
Outputs: views (front/34/side/back), hand and face close-ups, extreme poses sheet, deformation_report.json.
"""
import bpy, bmesh, math, sys, os, json
import numpy as np
from mathutils import Vector, Euler
from mathutils.bvhtree import BVHTree

OUT = os.path.abspath(sys.argv[sys.argv.index("--") + 1])
os.makedirs(OUT, exist_ok=True)
scene = bpy.context.scene
body = bpy.data.objects["HeroBody_Blockout03"]
rig = bpy.data.objects["HeroRig_Blockout03"]
cam = bpy.data.objects["cam"]; lrig = bpy.data.objects["LightRig"]
PB = rig.pose.bones


def render(path, loc, look_at, ortho, w, h, light_yaw=None):
    scene.render.resolution_x, scene.render.resolution_y = w, h
    cam.data.ortho_scale = ortho
    cam.location = loc
    d = (Vector(look_at) - Vector(loc)).normalized()
    cam.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    if light_yaw is not None:
        lrig.rotation_euler = (0, 0, light_yaw)
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    return path


def sheet(paths, out):
    imgs = [bpy.data.images.load(p) for p in paths]
    arrs = []
    hmax = max(i.size[1] for i in imgs)
    for i in imgs:
        w, h = i.size
        a = np.array(i.pixels[:], dtype=np.float32).reshape(h, w, 4)
        if h < hmax:
            pad = np.zeros((hmax - h, w, 4), dtype=np.float32); pad[..., 3] = 1
            a = np.concatenate([a, pad], axis=0)
        arrs.append(a)
    s = np.concatenate(arrs, axis=1)
    im = bpy.data.images.new("sheet", width=s.shape[1], height=s.shape[0], alpha=True)
    im.pixels = s.ravel(); im.filepath_raw = out; im.file_format = "PNG"; im.save()
    return out


def view_dir(ang_deg, dist=6.0, z=0.92):
    a = math.radians(ang_deg)
    return (dist * math.sin(a), -dist * math.cos(a), z)


def reset_pose():
    for pb in PB:
        pb.rotation_mode = "XYZ"
        pb.rotation_euler = (0, 0, 0); pb.location = (0, 0, 0); pb.scale = (1, 1, 1)
    rig["ik_legs"] = 0.0; rig["ik_arms"] = 0.0
    bpy.context.view_layer.update()


reset_pose()
views = []
for nm, ang in (("frente", 0), ("tres_quartos", 35), ("lado", -90), ("costas", 180)):
    views.append(render(os.path.join(OUT, f"view_{nm}.png"), view_dir(ang), (0, 0, 0.92), 2.0, 600, 1200, math.radians(ang)))
sheet(views, os.path.join(OUT, "views_sheet.png"))

# close-ups: left hand (outside, front, palm side) and face (front, 3/4, side)
hand = PB["hand.L"]; hc = rig.matrix_world @ ((hand.head + PB["middle_02.L"].tail) / 2)
closes = []
for nm, ang in (("mao_fora", 90), ("mao_frente", 0), ("mao_palma", -60)):
    a = math.radians(ang)
    loc = (hc.x + 2 * math.sin(a), hc.y - 2 * math.cos(a), hc.z)
    closes.append(render(os.path.join(OUT, f"close_{nm}.png"), loc, hc, 0.26, 500, 500, a))
head = rig.matrix_world @ ((PB["head"].head + PB["head"].tail) / 2)
for nm, ang in (("rosto_frente", 0), ("rosto_34", 35), ("rosto_lado", -90)):
    a = math.radians(ang)
    loc = (head.x + 2 * math.sin(a), head.y - 2 * math.cos(a), head.z)
    closes.append(render(os.path.join(OUT, f"close_{nm}.png"), loc, head, 0.32, 500, 500, a))
sheet(closes, os.path.join(OUT, "closeups_sheet.png"))


# ------------------------------------------------------------------ deformation metrics
def eval_mesh():
    dg = bpy.context.evaluated_depsgraph_get()
    ev = body.evaluated_get(dg)
    me = ev.to_mesh()
    bm = bmesh.new(); bm.from_mesh(me); bm.transform(body.matrix_world)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    ev.to_mesh_clear()
    return bm


def self_hits(bm):
    tree = BVHTree.FromBMesh(bm)
    bm.faces.ensure_lookup_table()
    pairs = tree.overlap(tree)
    n = 0
    for a, b in pairs:
        if a >= b:
            continue
        va = {v.index for v in bm.faces[a].verts}; vb = {v.index for v in bm.faces[b].verts}
        if va & vb:
            continue
        n += 1
    return n


def metrics():
    bm = eval_mesh()
    vol = bm.calc_volume(signed=False)
    hits = self_hits(bm)
    bm.free()
    return vol, hits


def flex(name, deg, axis=0):
    e = [0, 0, 0]; e[axis] = math.radians(deg)
    PB[name].rotation_euler = Euler(e)


def lift(nm, deg):
    """Rotate around local Z with the sign that lifts the bone tail (frontal plane)."""
    best = None
    for sgn in (1, -1):
        PB[nm].rotation_euler = (0, 0, math.radians(sgn * deg)); bpy.context.view_layer.update()
        z = (rig.matrix_world @ PB[nm].tail).z
        if best is None or z > best[0]:
            best = (z, sgn)
    PB[nm].rotation_euler = (0, 0, math.radians(best[1] * deg))


def abduct(side, deg):
    """Raise the arm sideways: pick the local-Z sign that lifts the hand."""
    nm = f"upper_arm.{side}"
    best = None
    for sgn in (1, -1):
        PB[nm].rotation_euler = (0, 0, math.radians(sgn * deg)); bpy.context.view_layer.update()
        z = (rig.matrix_world @ PB[nm].tail).z
        if best is None or z > best[0]:
            best = (z, sgn)
    PB[nm].rotation_euler = (0, 0, math.radians(best[1] * deg))


FINGERS = [f"{f}_{k:02d}" for f in ("index", "middle", "ring", "pinky") for k in (1, 2, 3)]
POSES = {
    "bracos_erguidos_150": lambda: (lift("clavicle.L", 25), lift("clavicle.R", 25), abduct("L", 125), abduct("R", 125)),
    "cotovelos_145": lambda: (flex("upper_arm.L", 60), flex("forearm.L", 145), flex("upper_arm.R", 20), flex("forearm.R", 145)),
    "agachamento_profundo": lambda: (flex("thigh.L", 115), flex("shin.L", -140), flex("thigh.R", 115), flex("shin.R", -140),
                                     flex("foot.L", 30), flex("foot.R", 30), flex("spine_01", 25), flex("spine_02", 15)),
    "torcao_tronco_cabeca": lambda: (flex("spine_02", 15, 1), flex("spine_03", 15, 1), flex("spine_04", 15, 1),
                                     flex("neck_01", 25, 1), flex("head", 45, 1), flex("jaw", 25)),
    "punho_e_dedos": lambda: [flex("hand.L", 60), flex("hand.R", -50)] + [flex(f + ".L", 95) for f in FINGERS] +
                             [flex(f + ".R", 40) for f in FINGERS] + [flex("thumb_02.L", 45), flex("thumb_03.L", 50)],
    "chute_e_passada": lambda: (flex("thigh.L", 95), flex("shin.L", -20), flex("thigh.R", -35), flex("shin.R", -60),
                                flex("toe_big.R", -40), flex("toes_small.R", -40)),
    "braco_cruzado": lambda: (flex("upper_arm.L", 90), flex("upper_arm.L", 90), abduct("R", 0), flex("upper_arm.R", 80),
                              flex("forearm.R", 70)),
}
reset_pose()
v0, h0 = metrics()
report = {"rest": {"volume_m3": round(v0, 6), "self_hit_pairs": h0}, "poses": {}}
pose_imgs = []
for pname, fn in POSES.items():
    reset_pose(); fn(); bpy.context.view_layer.update()
    v, h = metrics()
    report["poses"][pname] = {"volume_ratio": round(v / v0, 4), "self_hit_pairs": h, "new_hits_vs_rest": h - h0}
    for ang in (0, 35):
        pose_imgs.append(render(os.path.join(OUT, f"extremo_{pname}_{ang}.png"), view_dir(ang), (0, 0, 0.92), 2.1, 380, 760,
                                math.radians(ang)))
reset_pose()
sheet(pose_imgs[:8], os.path.join(OUT, "extremos_sheet_a.png"))
sheet(pose_imgs[8:], os.path.join(OUT, "extremos_sheet_b.png"))
json.dump(report, open(os.path.join(OUT, "deformation_report.json"), "w"), indent=2)
print("REPORT", json.dumps(report))
