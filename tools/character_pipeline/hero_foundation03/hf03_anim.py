"""NARULEM HF03 - fundamental animation candidates (Claude Code, 2026-12-03).

blender -b <hero_foundation03.blend> --python hf03_anim.py -- <out.blend>

Original keyframed performances (no mocap, no third-party poses). Conventions of HeroRig_Blockout03:
local +X rotation = flexion toward the front (spine, hip, shoulder, elbow, fingers); knee flexion = -X;
foot/toe +X = toes up. Legs use foot IK (ik_legs = 1) except during the roll; arms are FK.
Character faces -Y. Loops are authored with key N == key 0 and exported as frames 0..N-1.
"""
import bpy, math, sys, os, json
from mathutils import Vector, Matrix, Euler

OUTBLEND = os.path.abspath(sys.argv[sys.argv.index("--") + 1])
scene = bpy.context.scene
scene.render.fps = 24
rig = bpy.data.objects["HeroRig_Blockout03"]
body = bpy.data.objects["HeroBody_Blockout03"]
PB = rig.pose.bones
BN = rig.data.bones
for pb in PB:
    pb.rotation_mode = "XYZ"

SIDES = ("L", "R")
FINGERS = ("index", "middle", "ring", "pinky")
ROT_BONES = (["pelvis", "spine_01", "spine_02", "spine_03", "spine_04", "spine_05", "neck_01", "neck_02", "head", "jaw"] +
             [f"{b}.{s}" for s in SIDES for b in ("clavicle", "upper_arm", "forearm", "hand", "thigh", "shin",
                                                   "toe_big", "toes_small", "thumb_01", "thumb_02", "thumb_03")] +
             [f"{f}_{k:02d}.{s}" for s in SIDES for f in FINGERS for k in (1, 2, 3)])


def lift_sign(nm):
    best = None
    for sgn in (1, -1):
        PB[nm].rotation_euler = (0, 0, math.radians(sgn * 30)); bpy.context.view_layer.update()
        z = (rig.matrix_world @ PB[nm].tail).z
        if best is None or z > best[0]:
            best = (z, sgn)
    PB[nm].rotation_euler = (0, 0, 0); bpy.context.view_layer.update()
    return best[1]


LIFT = {nm: lift_sign(nm) for nm in [f"{b}.{s}" for s in SIDES for b in ("upper_arm", "clavicle")]}
L_LEG = BN["thigh.L"].length + BN["shin.L"].length
HIP0 = {s: BN[f"thigh.{s}"].head_local.copy() for s in SIDES}
ANK0 = {s: BN[f"foot_ik.{s}"].head_local.copy() for s in SIDES}
FOOTM0 = {s: BN[f"foot_ik.{s}"].matrix_local.copy() for s in SIDES}
GROUND_ANKLE = ANK0["L"].z


def clamp(v, a, b):
    return max(a, min(b, v))


# ------------------------------------------------------------------ sword proxy (original, simple longsword)
def build_sword():
    import bmesh
    hand = PB["hand.R"]
    i0 = BN["index_01.R"].head_local; p0 = BN["pinky_01.R"].head_local
    d = (BN["hand.R"].tail_local - BN["hand.R"].head_local).normalized()
    across = (i0 - p0).normalized()                      # blade direction through the fist (toward the index)
    n = d.cross(across).normalized()
    if n.x * 1 < 0:                                       # right hand: palm normal points +X (medial)
        n = -n
    G = (i0 + p0) / 2 + d * 0.026 + n * 0.010              # grip centre inside the closed fist
    bm = bmesh.new()

    def box(c, half, axis_u, axis_v, axis_w):
        vs = []
        for sx_ in (-1, 1):
            for sy in (-1, 1):
                for sz in (-1, 1):
                    vs.append(bm.verts.new(c + axis_u * half[0] * sx_ + axis_v * half[1] * sy + axis_w * half[2] * sz))
        idx = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
        for f_ in idx:
            bm.faces.new([vs[k] for k in f_])
    w = d                                                   # blade width axis (along the forearm)
    t = n                                                   # blade thickness axis
    box(G + across * 0.005, (0.105, 0.014, 0.013), across, w, t)                   # grip (wrapped)
    box(G - across * 0.108, (0.016, 0.022, 0.020), across, w, t)                   # pommel
    box(G + across * 0.118, (0.012, 0.100, 0.018), across, w, t)                   # cross-guard
    blade_len = 0.78
    # tapered blade with a ridge: built as a loft of rhombus sections
    secs = 8; prev = None
    for k in range(secs + 1):
        u = k / secs
        c = G + across * (0.13 + blade_len * u)
        hw = 0.026 * (1 - 0.55 * u) if k < secs else 0.002
        ht = 0.006 * (1 - 0.5 * u) if k < secs else 0.001
        ring = [bm.verts.new(c + w * hw), bm.verts.new(c + t * ht), bm.verts.new(c - w * hw), bm.verts.new(c - t * ht)]
        if prev:
            for j in range(4):
                bm.faces.new((prev[j], prev[(j + 1) % 4], ring[(j + 1) % 4], ring[j]))
        else:
            bm.faces.new(list(reversed(ring)))
        prev = ring
    bm.faces.new(prev)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new("HF03_Sword"); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new("HF03_Sword", me); scene.collection.objects.link(ob)
    for p in me.polygons:
        p.use_smooth = False
    mat = bpy.data.materials.new("hf03_steel"); mat.use_nodes = True
    mat.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.62, 0.64, 0.68, 1)
    mat.node_tree.nodes["Principled BSDF"].inputs["Metallic"].default_value = 0.6
    me.materials.append(mat)
    ob.parent = rig; ob.parent_type = "BONE"; ob.parent_bone = "hand.R"
    bpy.context.view_layer.update()
    ob.matrix_world = Matrix.Identity(4)
    bm_pose = rig.matrix_world @ hand.matrix @ Matrix.Translation(Vector((0, hand.length, 0)))
    ob.matrix_parent_inverse = bm_pose.inverted()
    ob.matrix_world = Matrix.Identity(4)
    return ob


SWORD = build_sword()
HAND_REST_R = (rig.matrix_world @ BN["hand.R"].matrix_local).to_3x3()
_i0 = BN["index_01.R"].head_local; _p0 = BN["pinky_01.R"].head_local
ACROSS_REST = (_i0 - _p0).normalized()


def blade_dir():
    bpy.context.view_layer.update()
    m = (rig.matrix_world @ PB["hand.R"].matrix).to_3x3()
    return (m @ HAND_REST_R.inverted() @ ACROSS_REST).normalized()


def keep_blade_sagittal(P):
    """2D side-view game: rotate the wrist (deviation + twist) so the blade stays in the YZ plane."""
    base = PB["hand.R"].rotation_euler.copy()
    best = None
    for dz in range(-70, 71, 5):
        for dy in range(-40, 41, 10):
            PB["hand.R"].rotation_euler = (base.x, base.y + math.radians(dy), base.z + math.radians(dz))
            d = blade_dir()
            cost = abs(d.x) + 0.002 * (abs(dz) + abs(dy))
            if best is None or cost < best[0]:
                best = (cost, dy, dz)
    PB["hand.R"].rotation_euler = (base.x, base.y + math.radians(best[1]), base.z + math.radians(best[2]))
    bpy.context.view_layer.update()


def ground_contact(P):
    """FK poses (roll): put the lowest point of the deformed body on the floor."""
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    ev = body.evaluated_get(dg); me = ev.to_mesh()
    mw = body.matrix_world
    zmin = min((mw @ v.co).z for v in me.vertices)
    ev.to_mesh_clear()
    loc = PB["pelvis"].location.copy(); loc.y -= zmin; PB["pelvis"].location = loc
    bpy.context.view_layer.update()
SWORD.hide_render = True
SWORD.animation_data_create()


# ------------------------------------------------------------------ pose keying
def grip_values(g):
    """g: 0 relaxed hanging hand, 1 closed fist on a grip."""
    out = {}
    for f in FINGERS:
        out[f"{f}_01"] = (8 + 72 * g, 0, 0); out[f"{f}_02"] = (12 + 80 * g, 0, 0); out[f"{f}_03"] = (8 + 55 * g, 0, 0)
    out["thumb_01"] = (0, 0, 0); out["thumb_02"] = (10 + 25 * g, 0, 0); out["thumb_03"] = (8 + 35 * g, 0, 0)
    return out


def apply_pose(P):
    for nm in ROT_BONES:
        PB[nm].rotation_euler = (0, 0, 0)
    for s in SIDES:
        for k, v in grip_values(P.get(f"grip{s}", 0.15)).items():
            PB[f"{k}.{s}"].rotation_euler = Euler([math.radians(a) for a in v])
    for nm, v in P.items():
        if nm in PB and nm in ROT_BONES:
            x, y, z = v
            if nm in LIFT:
                z = z * LIFT[nm]
                y = y * (1 if nm.endswith(".L") else -1)
            PB[nm].rotation_euler = Euler((math.radians(x), math.radians(y), math.radians(z)))
    pl = Vector(P.get("pelvis_loc", (0, 0, 0)))         # (side, up, forward) in metres
    # reachability: lower the pelvis until both planted feet are reachable (98.5% of leg length)
    ik = P.get("ik_legs", 1.0)
    feet = {}
    for s in SIDES:
        fy, fz, pitch = P.get(f"foot{s}", (ANK0[s].y, GROUND_ANKLE, 0.0))[:3]
        fx = ANK0[s].x + (P.get(f"foot{s}")[3] if f"foot{s}" in P and len(P[f"foot{s}"]) > 3 else 0.0)
        feet[s] = (Vector((fx, fy, fz)), pitch)
    if ik > 0.5:
        for s in SIDES:
            hip = HIP0[s] + Vector((pl.x, -pl.z, pl.y))
            dist = (feet[s][0] - hip).length
            lim = 0.985 * L_LEG
            if dist > lim:
                dxy = Vector((feet[s][0].x - hip.x, feet[s][0].y - hip.y, 0)).length
                need_z = feet[s][0].z + math.sqrt(max(lim ** 2 - dxy ** 2, 0.0))
                pl.y -= (hip.z - need_z)
    PB["pelvis"].location = (pl.x, pl.y, pl.z)
    for s in SIDES:
        pos, pitch = feet[s]
        rot = Matrix.Rotation(math.radians(-pitch), 4, "X")
        m0 = FOOTM0[s]
        M = Matrix.Translation(pos) @ rot @ Matrix.Translation(-m0.translation) @ m0
        PB[f"foot_ik.{s}"].matrix = M
        toe = P.get(f"toe{s}", max(0.0, -pitch) * 0.85)
        PB[f"toe_big.{s}"].rotation_euler = (math.radians(toe), 0, 0)
        PB[f"toes_small.{s}"].rotation_euler = (math.radians(toe), 0, 0)
    rig["ik_legs"] = ik
    rig["ik_arms"] = 0.0
    bpy.context.view_layer.update()


def key_all(frame):
    for nm in ROT_BONES:
        PB[nm].keyframe_insert("rotation_euler", frame=frame)
    PB["pelvis"].keyframe_insert("location", frame=frame)
    for s in SIDES:
        PB[f"foot_ik.{s}"].keyframe_insert("location", frame=frame)
        PB[f"foot_ik.{s}"].keyframe_insert("rotation_euler", frame=frame)
    rig.keyframe_insert('["ik_legs"]', frame=frame)


def make_action(name, keys, frames, loop, interp=None, sword=False, post=None):
    act = bpy.data.actions.new(name)
    rig.animation_data_create(); rig.animation_data.action = act
    for f, P in keys:
        apply_pose(P)
        if post:
            post(P)
        key_all(f)
    for fc in _fcurves(act):
        for kp in fc.keyframe_points:
            kp.interpolation = "BEZIER"; kp.handle_left_type = kp.handle_right_type = "AUTO_CLAMPED"
        if interp:
            for (f0, f1, mode) in interp:
                for kp in fc.keyframe_points:
                    if f0 <= kp.co.x < f1:
                        kp.interpolation = mode
        fc.update()
    act["hf03_frames"] = frames; act["hf03_loop"] = loop; act["hf03_sword"] = sword
    act.use_fake_user = True
    return act


def _fcurves(act):
    try:
        return list(act.fcurves)
    except AttributeError:      # layered actions (Blender 4.4+/5.x)
        out = []
        for layer in act.layers:
            for strip in layer.strips:
                for cb in strip.channelbags:
                    out.extend(cb.fcurves)
        return out


# ------------------------------------------------------------------ shared poses
AY = ANK0["L"].y
IDLE = {"spine_03": (2, 0, 0), "spine_04": (-2, 0, 0), "head": (2, 0, 0), "neck_01": (-1, 0, 0),
        "upper_arm.L": (4, 0, 6), "upper_arm.R": (4, 0, 6), "forearm.L": (12, 0, 0), "forearm.R": (12, 0, 0),
        "hand.L": (6, 0, 0), "hand.R": (6, 0, 0), "gripL": 0.2, "gripR": 0.2,
        "footL": (AY - 0.03, GROUND_ANKLE, 0), "footR": (AY + 0.05, GROUND_ANKLE, 0, -0.015),
        "pelvis_loc": (0.008, -0.012, 0)}


def merged(base, **over):
    P = dict(base)
    for k, v in over.items():
        P[k.replace("__", ".")] = v
    return P


ACTIONS = {}

# 1) IDLE with breathing: 48 frames (2 s), chest rise, clavicles, slight weight shift, finger life
keys = []
for f, ph in ((0, 0.0), (12, 0.25), (24, 0.5), (36, 0.75), (48, 1.0)):
    b = math.sin(2 * math.pi * ph)
    P = merged(IDLE)
    P["spine_04"] = (-2 - 1.6 * b, 0, 0); P["spine_05"] = (-1.2 * b, 0, 0)
    P["clavicle.L"] = (0, 0, 1.4 * b); P["clavicle.R"] = (0, 0, 1.4 * b)
    P["head"] = (2 + 1.0 * b, 0, 0)
    P["pelvis_loc"] = (0.008 + 0.004 * math.sin(2 * math.pi * ph + 0.6), -0.012 + 0.003 * b, 0)
    P["upper_arm.L"] = (4 + 1.5 * b, 0, 6 + 1.0 * b); P["upper_arm.R"] = (4 + 1.2 * b, 0, 6 + 0.8 * b)
    P["gripL"] = 0.2 + 0.05 * b; P["gripR"] = 0.2 - 0.04 * b
    keys.append((f, P))
ACTIONS["idle"] = make_action("HF03_idle", keys, 48, True)


# 2) WALK: 32 frames loop (two steps, 1.33 s). Foot trajectories in-place (treadmill), heel strike/toe off.
def foot_cycle(p, stride, lift, stance=0.6):
    """Return (y, z, pitch) for phase p (0 = heel strike in front)."""
    p = p % 1.0
    if p < stance:
        u = p / stance
        y = AY - stride / 2 + stride * u
        pitch = 14 * (1 - u / 0.15) if u < 0.15 else (0 if u < 0.7 else -32 * (u - 0.7) / 0.3)
        z = GROUND_ANKLE + (0.10 * math.sin(math.radians(-pitch)) if pitch < 0 else 0.0)
    else:
        u = (p - stance) / (1 - stance)
        y = AY + stride / 2 - stride * (0.5 - 0.5 * math.cos(math.pi * u))
        z = GROUND_ANKLE + lift * math.sin(math.pi * u) ** 0.8 + 0.10 * math.sin(math.radians(32)) * (1 - u) ** 2
        pitch = -32 * (1 - u) ** 1.5 + 16 * u ** 2
    return (y, z, pitch)


keys = []
N = 32
for f in range(0, N + 1, 4):
    p = f / N
    P = merged(IDLE)
    P["footL"] = foot_cycle(p, 0.56, 0.09)
    P["footR"] = foot_cycle(p + 0.5, 0.56, 0.09) + (-0.015,)
    P["footL"] = P["footL"] + (0.005,)
    bob = math.cos(4 * math.pi * p)
    P["pelvis_loc"] = (0.012 * math.cos(2 * math.pi * p), -0.010 - 0.012 * bob, 0.0)
    P["pelvis"] = (2, 6 * math.cos(2 * math.pi * p), 2.5 * math.sin(2 * math.pi * p))
    P["spine_02"] = (2, -3 * math.cos(2 * math.pi * p), 0)
    P["spine_04"] = (-1, -4 * math.cos(2 * math.pi * p), 0)
    P["head"] = (2, 2 * math.cos(2 * math.pi * p), 0)
    sw = math.cos(2 * math.pi * p)          # +1: left leg in front -> left arm back
    P["upper_arm.L"] = (-18 * sw + 4, 0, 7); P["upper_arm.R"] = (18 * sw + 4, 0, 7)
    P["forearm.L"] = (10 + 12 * max(0, -sw), 0, 0); P["forearm.R"] = (10 + 12 * max(0, sw), 0, 0)
    P["gripL"] = 0.25; P["gripR"] = 0.25
    keys.append((f, P))
ACTIONS["walk"] = make_action("HF03_walk", keys, N, True)

# 3) RUN: 16 frames loop (0.67 s). Athletic, human, upright chest, high hips (user: no feral lean).
N = 16


def run_foot(p):
    p = p % 1.0
    if p < 0.34:            # stance: contact slightly ahead, push behind
        u = p / 0.34
        y = AY - 0.10 + 0.38 * u
        z = GROUND_ANKLE + (0.0 if u < 0.6 else 0.09 * (u - 0.6) / 0.4)
        pitch = 8 * (1 - u / 0.2) if u < 0.2 else -38 * max(0.0, (u - 0.45) / 0.55)
    else:                   # recovery: heel up behind, knee drive, reach
        u = (p - 0.34) / 0.66
        y = AY + 0.28 - 0.38 * (0.5 - 0.5 * math.cos(math.pi * u)) - 0.05 * math.sin(math.pi * u)
        z = GROUND_ANKLE + 0.09 + 0.22 * math.sin(math.pi * min(1.0, u * 1.15)) ** 1.2 - 0.09 * u
        pitch = -38 * (1 - u) + 14 * u ** 2
    return (y, max(GROUND_ANKLE, z), pitch)


keys = []
for f in range(0, N + 1, 2):
    p = f / N
    P = merged(IDLE)
    P["footL"] = run_foot(p) + (0.005,)
    P["footR"] = run_foot(p + 0.5) + (-0.015,)
    c2 = math.cos(4 * math.pi * p)          # bounce: low at mid-stance, high in flight
    P["pelvis_loc"] = (0.006 * math.cos(2 * math.pi * p), -0.020 - 0.018 * c2, 0.02)
    sw = math.cos(2 * math.pi * p)
    P["pelvis"] = (6, 8 * sw, 2 * math.sin(2 * math.pi * p))
    P["spine_01"] = (3, 0, 0); P["spine_02"] = (3, -4 * sw, 0); P["spine_03"] = (2, -5 * sw, 0)
    P["spine_04"] = (-3, -4 * sw, 0); P["spine_05"] = (-2, 0, 0)
    P["neck_01"] = (-4, 0, 0); P["head"] = (-3, 3 * sw, 0)
    P["upper_arm.L"] = (-48 * sw + 2, 0, 8); P["upper_arm.R"] = (48 * sw + 2, 0, 8)
    P["forearm.L"] = (78 - 14 * sw, 0, 0); P["forearm.R"] = (78 + 14 * sw, 0, 0)
    P["hand.L"] = (8, 0, 0); P["hand.R"] = (8, 0, 0)
    P["gripL"] = 0.55; P["gripR"] = 0.55
    keys.append((f, P))
ACTIONS["run"] = make_action("HF03_run", keys, N, True)
RUN0 = keys[0][1]; RUN_MID = keys[4][1]

# 4) RUN START: 14 frames, idle -> push-off -> knee drive -> run phase 0
P0 = merged(IDLE)
P4 = merged(IDLE, spine_01=(8, 0, 0), spine_02=(8, 0, 0), spine_03=(4, 0, 0), spine_04=(-2, 0, 0), neck_01=(-6, 0, 0),
            head=(-4, 0, 0), pelvis=(6, -6, 0), upper_arm__L=(45, 0, 10), upper_arm__R=(-35, 0, 10),
            forearm__L=(85, 0, 0), forearm__R=(70, 0, 0), gripL=0.5, gripR=0.5,
            footL=(AY - 0.05, GROUND_ANKLE, 0, 0.005), footR=(AY + 0.26, GROUND_ANKLE + 0.06, -40, -0.015),
            pelvis_loc=(0.0, -0.08, 0.04))
P8 = merged(RUN_MID)
ACTIONS["run_start"] = make_action("HF03_run_start", [(0, P0), (4, P4), (9, P8), (13, RUN0)], 14, False)

# 5) RUN STOP: 18 frames, braking plant, weight back, settle with overshoot
S0 = merged(RUN0)
S4 = merged(IDLE, spine_01=(-4, 0, 0), spine_02=(-6, 0, 0), spine_03=(-4, 0, 0), neck_01=(4, 0, 0), head=(4, 0, 0),
            pelvis=(-6, 0, 0), upper_arm__L=(30, 0, 18), upper_arm__R=(20, 0, 18), forearm__L=(55, 0, 0),
            forearm__R=(60, 0, 0), gripL=0.4, gripR=0.4,
            footL=(AY - 0.34, GROUND_ANKLE, 18, 0.005), footR=(AY + 0.22, GROUND_ANKLE + 0.05, -30, -0.015),
            pelvis_loc=(0, -0.09, -0.05))
S9 = merged(IDLE, spine_01=(6, 0, 0), spine_02=(6, 0, 0), spine_03=(2, 0, 0), head=(-2, 0, 0),
            upper_arm__L=(12, 0, 10), upper_arm__R=(10, 0, 10), forearm__L=(30, 0, 0), forearm__R=(30, 0, 0),
            footL=(AY - 0.12, GROUND_ANKLE, 0, 0.005), footR=(AY + 0.02, GROUND_ANKLE, 0, -0.015),
            pelvis_loc=(0, -0.07, -0.01))
S14 = merged(IDLE, spine_02=(-2, 0, 0), head=(3, 0, 0), pelvis_loc=(0.004, -0.02, 0))
ACTIONS["run_stop"] = make_action("HF03_run_stop", [(0, S0), (4, S4), (9, S9), (14, S14), (17, merged(IDLE))], 18, False)

# 6) JUMP: 20 frames (anticipation, takeoff, rise, apex tuck). In-place: physics moves the character.
J0 = merged(IDLE)
J5 = merged(IDLE, spine_01=(14, 0, 0), spine_02=(12, 0, 0), spine_03=(4, 0, 0), neck_01=(-8, 0, 0), head=(-6, 0, 0),
            upper_arm__L=(-45, 0, 14), upper_arm__R=(-45, 0, 14), forearm__L=(25, 0, 0), forearm__R=(25, 0, 0),
            gripL=0.4, gripR=0.4, pelvis_loc=(0, -0.20, 0.03),
            footL=(AY - 0.03, GROUND_ANKLE, 0, 0.005), footR=(AY + 0.05, GROUND_ANKLE, 0, -0.015))
J8 = merged(IDLE, spine_01=(-2, 0, 0), spine_02=(-3, 0, 0), spine_04=(-6, 0, 0), head=(-6, 0, 0),
            upper_arm__L=(135, 0, 14), upper_arm__R=(125, 0, 14), forearm__L=(25, 0, 0), forearm__R=(30, 0, 0),
            gripL=0.3, gripR=0.3, pelvis_loc=(0, 0.02, 0),
            footL=(AY - 0.02, GROUND_ANKLE + 0.07, -45, 0.005), footR=(AY + 0.04, GROUND_ANKLE + 0.07, -45, -0.015))
J12 = merged(IDLE, spine_01=(2, 0, 0), spine_04=(-4, 0, 0), head=(-4, 0, 0),
             upper_arm__L=(110, 0, 25), upper_arm__R=(95, 0, 25), forearm__L=(35, 0, 0), forearm__R=(40, 0, 0),
             gripL=0.3, gripR=0.3, pelvis_loc=(0, 0.02, 0),
             footL=(AY - 0.10, GROUND_ANKLE + 0.26, -10, 0.005), footR=(AY + 0.10, GROUND_ANKLE + 0.18, -30, -0.015))
J16 = merged(IDLE, spine_01=(8, 0, 0), spine_02=(4, 0, 0), head=(-4, 0, 0),
             upper_arm__L=(60, 0, 40), upper_arm__R=(50, 0, 40), forearm__L=(40, 0, 0), forearm__R=(45, 0, 0),
             gripL=0.35, gripR=0.35, pelvis_loc=(0, 0.02, 0),
             footL=(AY - 0.16, GROUND_ANKLE + 0.36, 0, 0.005), footR=(AY + 0.02, GROUND_ANKLE + 0.32, -15, -0.015))
J19 = merged(J16, upper_arm__L=(50, 0, 45), upper_arm__R=(42, 0, 45),
             footL=(AY - 0.14, GROUND_ANKLE + 0.33, 4, 0.005), footR=(AY + 0.02, GROUND_ANKLE + 0.30, -10, -0.015))
ACTIONS["jump"] = make_action("HF03_jump", [(0, J0), (5, J5), (8, J8), (12, J12), (16, J16), (19, J19)], 20, False,
                              interp=[(5, 8, "LINEAR")])

# 7) LAND: 14 frames (legs reaching, impact absorption through hips/spine, recovery)
L0 = merged(IDLE, upper_arm__L=(45, 0, 45), upper_arm__R=(38, 0, 45), forearm__L=(30, 0, 0), forearm__R=(35, 0, 0),
            footL=(AY - 0.08, GROUND_ANKLE + 0.06, 6, 0.005), footR=(AY + 0.06, GROUND_ANKLE + 0.04, 0, -0.015),
            pelvis_loc=(0, 0.0, 0))
L2 = merged(IDLE, spine_01=(18, 0, 0), spine_02=(14, 0, 0), spine_03=(6, 0, 0), neck_01=(-10, 0, 0), head=(-8, 0, 0),
            upper_arm__L=(35, 0, 30), upper_arm__R=(28, 0, 30), forearm__L=(45, 0, 0), forearm__R=(50, 0, 0),
            gripL=0.4, gripR=0.4, pelvis_loc=(0, -0.24, 0.03),
            footL=(AY - 0.08, GROUND_ANKLE, 0, 0.005), footR=(AY + 0.06, GROUND_ANKLE, 0, -0.015))
L6 = merged(L2, spine_01=(14, 0, 0), spine_02=(10, 0, 0), pelvis_loc=(0, -0.20, 0.02),
            upper_arm__L=(20, 0, 18), upper_arm__R=(16, 0, 18))
L13 = merged(IDLE, footL=(AY - 0.06, GROUND_ANKLE, 0, 0.005), footR=(AY + 0.06, GROUND_ANKLE, 0, -0.015))
ACTIONS["land"] = make_action("HF03_land", [(0, L0), (2, L2), (6, L6), (13, L13)], 14, False, interp=[(0, 2, "LINEAR")])

# 8) DODGE (forward roll): 20 frames, FK legs, pelvis rotates a full turn around the hips
D0 = merged(IDLE, ik_legs=0.0)
D3 = merged(IDLE, ik_legs=0.0, spine_01=(25, 0, 0), spine_02=(20, 0, 0), spine_03=(10, 0, 0), head=(20, 0, 0),
            thigh__L=(70, 0, 0), shin__L=(-95, 0, 0), thigh__R=(20, 0, 0), shin__R=(-60, 0, 0),
            upper_arm__L=(60, 0, 15), upper_arm__R=(60, 0, 15), forearm__L=(60, 0, 0), forearm__R=(60, 0, 0),
            gripL=0.6, gripR=0.6, pelvis_loc=(0, -0.22, 0.10))
TUCK = dict(ik_legs=0.0, spine_01=(30, 0, 0), spine_02=(30, 0, 0), spine_03=(20, 0, 0), spine_04=(10, 0, 0),
            neck_01=(20, 0, 0), head=(25, 0, 0), thigh__L=(125, 0, 0), shin__L=(-140, 0, 0), thigh__R=(120, 0, 0),
            shin__R=(-140, 0, 0), upper_arm__L=(70, 0, 10), upper_arm__R=(70, 0, 10), forearm__L=(110, 0, 0),
            forearm__R=(110, 0, 0), gripL=0.7, gripR=0.7)
D6 = merged(IDLE, pelvis=(70, 0, 0), pelvis_loc=(0, -0.48, 0.25), **TUCK)
D9 = merged(IDLE, pelvis=(180, 0, 0), pelvis_loc=(0, -0.56, 0.30), **TUCK)
D12 = merged(IDLE, pelvis=(290, 0, 0), pelvis_loc=(0, -0.52, 0.25), **TUCK)
D15 = merged(IDLE, ik_legs=0.0, pelvis=(350, 0, 0), spine_01=(20, 0, 0), spine_02=(15, 0, 0), head=(-5, 0, 0),
             thigh__L=(95, 0, 0), shin__L=(-120, 0, 0), thigh__R=(60, 0, 0), shin__R=(-110, 0, 0),
             upper_arm__L=(40, 0, 20), upper_arm__R=(40, 0, 20), forearm__L=(50, 0, 0), forearm__R=(50, 0, 0),
             gripL=0.5, gripR=0.5, pelvis_loc=(0, -0.34, 0.12))
D19 = merged(IDLE, ik_legs=0.0, pelvis=(360, 0, 0), spine_01=(8, 0, 0), thigh__L=(20, 0, 0), shin__L=(-35, 0, 0),
             thigh__R=(8, 0, 0), shin__R=(-25, 0, 0), pelvis_loc=(0, -0.06, 0.0))
ACTIONS["dodge"] = make_action("HF03_dodge", [(0, D0), (3, D3), (6, D6), (9, D9), (12, D12), (15, D15), (19, D19)], 20,
                               False, post=ground_contact)

# 9) COMBAT STANCE: 32 frames loop, sword in the right hand, staggered feet, breathing
STANCE = merged(IDLE, spine_01=(4, 0, 0), spine_02=(3, -4, 0), spine_03=(2, -3, 0), spine_04=(-3, 0, 0), head=(-2, 5, 0),
                neck_01=(0, 2, 0), pelvis=(3, 6, 0),
                upper_arm__R=(48, 0, 6), forearm__R=(68, 0, 0), hand__R=(-10, 0, 0), gripR=1.0,
                upper_arm__L=(40, 0, 22), forearm__L=(70, 0, 0), hand__L=(-6, 0, 0), gripL=0.6,
                footL=(AY - 0.20, GROUND_ANKLE, 0, 0.02), footR=(AY + 0.18, GROUND_ANKLE, 0, -0.04),
                pelvis_loc=(0, -0.07, 0.0))
keys = []
for f, ph in ((0, 0.0), (8, 0.25), (16, 0.5), (24, 0.75), (32, 1.0)):
    b = math.sin(2 * math.pi * ph)
    P = merged(STANCE)
    P["pelvis_loc"] = (0, -0.07 - 0.008 * (0.5 + 0.5 * b), 0)
    P["spine_04"] = (-3 - 1.2 * b, 0, 0)
    P["upper_arm.R"] = (48 + 2 * b, 0, 6); P["forearm.R"] = (68 + 2.5 * b, 0, 0)
    keys.append((f, P))
ACTIONS["combat_stance"] = make_action("HF03_combat_stance", keys, 32, True, sword=True, post=keep_blade_sagittal)

# 10) SWORD ATTACK (basic, one-handed): 24 frames, pose-to-pose: load, hold, release, impact, overshoot, recovery
A0 = merged(STANCE)
A5 = merged(STANCE, spine_01=(-2, 0, 0), spine_02=(-3, -10, 0), spine_03=(-2, -6, 0), head=(-2, 8, 0), pelvis=(0, 12, 0),
            upper_arm__R=(150, 0, 8), forearm__R=(105, 0, 0), hand__R=(-30, 0, 0),
            upper_arm__L=(55, 0, 30), forearm__L=(60, 0, 0),
            footL=(AY - 0.22, GROUND_ANKLE + 0.02, 6, 0.02), footR=(AY + 0.20, GROUND_ANKLE, 0, -0.04),
            pelvis_loc=(0, -0.08, -0.03))
A7 = merged(A5, upper_arm__R=(158, 0, 8), forearm__R=(110, 0, 0), pelvis_loc=(0, -0.085, -0.035))
A9 = merged(STANCE, spine_01=(10, 0, 0), spine_02=(8, 6, 0), spine_03=(4, 4, 0), head=(-4, -3, 0), pelvis=(6, -4, 0),
            upper_arm__R=(95, 0, 6), forearm__R=(35, 0, 0), hand__R=(10, 0, 0),
            upper_arm__L=(-10, 0, 25), forearm__L=(40, 0, 0),
            footL=(AY - 0.30, GROUND_ANKLE, 0, 0.02), footR=(AY + 0.18, GROUND_ANKLE + 0.03, -20, -0.04),
            pelvis_loc=(0, -0.10, 0.06))
A10 = merged(A9, spine_02=(14, 8, 0), spine_03=(6, 5, 0), upper_arm__R=(55, 0, 5), forearm__R=(12, 0, 0),
             hand__R=(25, 0, 0), pelvis_loc=(0, -0.12, 0.08))
A13 = merged(A10, spine_01=(16, 0, 0), spine_02=(18, 10, 0), upper_arm__R=(25, 0, 5), forearm__R=(18, 0, 0), hand__R=(35, 0, 0),
             upper_arm__L=(-20, 0, 28), pelvis_loc=(0, -0.13, 0.09))
A23 = merged(STANCE)
ACTIONS["sword_attack"] = make_action("HF03_sword_attack", [(0, A0), (5, A5), (7, A7), (9, A9), (10, A10), (13, A13), (23, A23)],
                                      24, False, interp=[(7, 10, "LINEAR")], sword=True, post=keep_blade_sagittal)

rig.animation_data.action = ACTIONS["idle"]
info = {k: {"action": a.name, "frames": a["hf03_frames"], "loop": bool(a["hf03_loop"]), "sword": bool(a["hf03_sword"])}
        for k, a in ACTIONS.items()}
rig["hf03_actions"] = json.dumps(info)
bpy.ops.wm.save_as_mainfile(filepath=OUTBLEND)
print("ANIMS", json.dumps(info))
