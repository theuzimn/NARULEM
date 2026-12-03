"""NARULEM - Hero Body Blockout03, v10: fitted to the measured silhouettes of image(6).png.

Front widths come from the front (bald) figure, depths from the side figure, both measured
row by row (measure_reference.py -> reference/silhouette.json). Scale: 940 px = 1.84 m.
Anatomy inside the silhouette = Gaussian surface relief. Then voxel union, junction fillets,
triangle collapse + planar dissolve (facets). Renders use the reference pixel scale and overlay
the reference outline (red) for a direct comparison.

blender -b --factory-startup --python build_blockout03_v10.py -- <silhouette.json> <ref.png> <out_dir> [faces] [angle]
"""
import bpy, bmesh, math, sys, os, json
import numpy as np
from mathutils import Vector, Matrix, Euler

argv = sys.argv[sys.argv.index("--") + 1:]
SIL, REF, OUT = argv[0], argv[1], os.path.abspath(argv[2])
FACES = int(argv[3]) if len(argv) > 3 else 2200
ANGLE = float(argv[4]) if len(argv) > 4 else 8.0
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# ------------------------------------------------------------------ reference measurements
D = json.load(open(SIL))
FIG_FRONT, FIG_MID, FIG_BACK = D["figures"][0], D["figures"][1], D["figures"][2]
GROUND, TOP = 962.0, 22.0
S = 1.84 / (GROUND - TOP)                 # metres per pixel
CX = 239.0                                # front figure axis (px)
XS0 = 1117.5                              # side figure datum (px) -> world y = 0
CX_BACK = 1541.0


def z_of(r):
    return (GROUND - r) * S


def front_segs(r):
    return FIG_FRONT["rows"].get(str(int(r)), [])


def side_ext(r):
    if r > 858:
        return None
    segs = [s for s in FIG_MID["rows"].get(str(int(r)), []) if s[0] > 1000]
    if not segs:
        return None
    return min(s[0] for s in segs), max(s[1] for s in segs)   # back (left), front (right)


def smooth(arr, k=5):
    arr = np.array(arr, dtype=float)
    out = arr.copy()
    for i in range(len(arr)):
        lo, hi = max(0, i - k // 2), min(len(arr), i + k // 2 + 1)
        vals = arr[lo:hi]
        vals = vals[~np.isnan(vals)]
        out[i] = vals.mean() if len(vals) else np.nan
    return out


def fill_nan(arr):
    arr = np.array(arr, dtype=float)
    idx = np.arange(len(arr))
    good = ~np.isnan(arr)
    return np.interp(idx, idx[good], arr[good])


# ------------------------------------------------------------------ geometry helpers
bm_all = bmesh.new()
X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
P = 2.4  # superellipse exponent: slightly squarer sections read as planes


def add_bm(tmp):
    me = bpy.data.meshes.new("tmp"); tmp.to_mesh(me); tmp.free()
    bm_all.from_mesh(me); bpy.data.meshes.remove(me)


def angdiff(a, b):
    return (a - b + 180) % 360 - 180


def bump_sum(theta, h, bumps):
    d = 0.0
    for (t0, h0, st, sh, amp, mirrored) in bumps:
        for tt in ((t0, 180 - t0) if mirrored else (t0,)):
            d += amp * math.exp(-0.5 * ((angdiff(theta, tt) / st) ** 2 + ((h - h0) / sh) ** 2))
    return d


def loft(rings, seg, bumps=(), p_exp=None, p_front=None):
    """rings: (center, u, v, r_u+, r_u-, r_v+(back), r_v-(front), h, ridge). theta 0 = +u, -90 = front."""
    P0 = p_exp or globals()["P"]
    bm = bmesh.new(); loops = []
    for (c, u, v, rup, run, rvp, rvn, h, ridge) in rings:
        c, u, v = Vector(c), Vector(u).normalized(), Vector(v).normalized()
        loop = []
        for i in range(seg):
            th = 2 * math.pi * i / seg
            cu, sv = math.cos(th), math.sin(th)
            P = (p_front or P0) if sv < 0 else P0
            eu = math.copysign(abs(cu) ** (2 / P), cu)
            ev = math.copysign(abs(sv) ** (2 / P), sv)
            p = u * ((rup if cu >= 0 else run) * eu) + v * ((rvp if sv >= 0 else rvn) * ev)
            deg = math.degrees(th) if th <= math.pi else math.degrees(th) - 360
            n = p.normalized() if p.length > 1e-9 else u
            amp = bump_sum(deg, h, bumps)
            if ridge:
                amp += ridge * math.exp(-0.5 * (angdiff(deg, -90) / 11) ** 2)
            loop.append(bm.verts.new(c + p + n * amp))
        loops.append(loop)
    for a, b in zip(loops, loops[1:]):
        for i in range(seg):
            j = (i + 1) % seg
            bm.faces.new((a[i], a[j], b[j], b[i]))
    bm.faces.new(list(reversed(loops[0]))); bm.faces.new(loops[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add_bm(bm)


def ell(center, radii, rot=None):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=20, v_segments=12, radius=1.0)
    m = Matrix.Translation(Vector(center)) @ (rot or Matrix.Identity(4)) @ Matrix.Diagonal((*radii, 1))
    bmesh.ops.transform(bm, matrix=m, verts=bm.verts); add_bm(bm)


# ------------------------------------------------------------------ HEAD (rows 22-152)
rows = np.arange(24, 153, 2)
hw = np.array([(max(s[1] for s in front_segs(r)) - min(s[0] for s in front_segs(r))) / 2 if front_segs(r) else np.nan
               for r in rows])
ear = (rows >= 82) & (rows <= 114)                         # remove the ears from the skull width
hw[ear] = np.interp(rows[ear], [80, 116], [np.interp(80, rows, hw), np.interp(116, rows, hw)])
hw = smooth(fill_nan(hw), 3)
ext = [side_ext(r) for r in rows]
back = fill_nan([e[0] if e else np.nan for e in ext]); front = fill_nan([e[1] if e else np.nan for e in ext])
# face profile: smooth envelope for the skull, residual (nose, lips, chin, brow) as a midline ridge
front_s = np.array([np.min(front[max(0, i - 4):i + 5]) for i in range(len(front))])
front_s = smooth(front_s, 5)
ridge = np.clip(front - front_s, 0, None)
ridge[(rows < 50) | (rows > 92)] = 0.0          # only the nose is a midline ridge; chin/lips stay in the profile
front_s = np.where((rows < 50) | (rows > 92), front, front_s)
front_s = smooth(front_s, 5)
ridge = smooth(ridge, 3)
head_rings = []
for i, r in enumerate(rows[::-1]):          # bottom -> top
    j = len(rows) - 1 - i
    mid = (back[j] + front_s[j]) / 2
    rf, rb = (front_s[j] - mid) * S, (mid - back[j]) * S
    # jaw underside: below the chin the width and the back shrink, the front keeps the chin line
    t = min(max((r - 126) / 26.0, 0.0), 1.0)
    jaw = math.sqrt(max(1 - t * t, 0.10))
    head_rings.append(((0, -(mid - XS0) * S, z_of(r)), X, Y, hw[j] * S * (0.55 + 0.45 * jaw), hw[j] * S * (0.55 + 0.45 * jaw),
                       rb * (0.45 + 0.55 * jaw), rf * (0.72 + 0.28 * jaw), z_of(r), ridge[j] * S))
zr = z_of
head_bumps = [   # HF03 face/cranium planes (theta: -90 = front midline)
    (-64, zr(70), 9, 0.011, -0.010, True),     # eye socket
    (-64, zr(71), 5, 0.005, 0.003, True),      # eyeball/lid volume inside the socket
    (-60, zr(58), 16, 0.007, 0.005, True),     # brow ridge
    (-30, zr(52), 14, 0.020, -0.003, True),    # temple plane
    (-46, zr(84), 12, 0.012, 0.005, True),     # cheekbone
    (-40, zr(104), 12, 0.012, -0.003, True),   # cheek hollow
    (-72, zr(96), 6, 0.012, -0.002, True),     # nasolabial fold
    (-90, zr(100), 14, 0.004, 0.002, False),   # upper lip
    (-90, zr(104.5), 18, 0.0025, -0.003, False),  # mouth line
    (-90, zr(109), 12, 0.004, 0.002, False),   # lower lip
    (-90, zr(124), 14, 0.010, 0.003, False),   # chin
    (-22, zr(126), 14, 0.012, 0.004, True),    # jaw corner
    (80, zr(40), 40, 0.030, 0.003, True),      # occipital fullness
]
loft(head_rings, seg=48, p_exp=2.05, p_front=1.75, bumps=head_bumps)
ear_z = z_of(98)
for s in (1, -1):
    ell((s * (41.5 * S + 0.002), -(0.5 * (np.interp(98, rows, back) + np.interp(98, rows, front)) - XS0) * S + 0.004, ear_z),
        (0.010, 0.020, 0.028))

# ------------------------------------------------------------------ TORSO (rows 135-548)
rows = np.arange(122, 549, 2)
full_hw, mid_hw, mid_c = [], [], []
for r in rows:
    segs = front_segs(r)
    lo, hi = min(s[0] for s in segs), max(s[1] for s in segs)
    full_hw.append((hi - lo) / 2)
    m = [s for s in segs if s[0] <= CX <= s[1] and s[1] - s[0] > 120]
    if len(segs) >= 3 and m:
        mid_hw.append((m[0][1] - m[0][0]) / 2); mid_c.append((m[0][1] + m[0][0]) / 2)
    else:
        mid_hw.append(np.nan); mid_c.append(np.nan)
full_hw, mid_hw = np.array(full_hw), np.array(mid_hw)
ARM_HW_TOP = 26.0
torso_hw = np.where(rows < 196, full_hw, np.nan)
torso_hw[rows < 150] = np.minimum(full_hw[rows < 150], 30.0)   # neck runs up inside the head
zone = (rows >= 196) & (rows < 236)
torso_hw[zone] = full_hw[zone] - 1.15 * ARM_HW_TOP      # deltoids belong to the arm loft
torso_hw[rows >= 276] = mid_hw[rows >= 276]
torso_hw = fill_nan(torso_hw)
torso_hw = smooth(torso_hw, 15)
ext = [side_ext(r) if r >= 150 else side_ext(150) for r in rows]
back = smooth(fill_nan([e[0] if e else np.nan for e in ext]), 15)
front = smooth(fill_nan([e[1] if e else np.nan for e in ext]), 15)
TORSO_DEPTH_BOTTOM = (front[-1] - back[-1]) / 2 * S
Zr = lambda r: z_of(r)
torso_bumps = [
    (-58, Zr(246), 22, 0.042, 0.014, True),   # pectoralis
    (-52, Zr(280), 26, 0.010, -0.006, True),  # pec lower edge
    (-90, Zr(250), 5, 0.060, -0.005, False),  # sternum
    (-62, Zr(192), 24, 0.009, 0.003, True),   # clavicle
    (-78, Zr(302), 8, 0.020, 0.007, True),    # rectus abdominis blocks
    (-78, Zr(336), 8, 0.020, 0.007, True),
    (-78, Zr(370), 8, 0.022, 0.006, True),
    (-90, Zr(345), 3.5, 0.13, -0.005, False), # linea alba
    (-78, Zr(319), 12, 0.006, -0.004, True),
    (-78, Zr(353), 12, 0.006, -0.004, True),
    (-82, Zr(415), 14, 0.035, 0.005, True),   # lower abdomen
    (-28, Zr(405), 16, 0.040, 0.006, True),   # external oblique
    (-35, Zr(468), 10, 0.010, -0.005, True),  # inguinal line
    (-20, Zr(290), 10, 0.018, 0.004, True),   # serratus
    (-22, Zr(312), 10, 0.018, 0.004, True),
    (55, Zr(255), 18, 0.050, 0.008, True),    # scapula
    (70, Zr(185), 26, 0.030, 0.007, True),    # trapezius
    (90, Zr(340), 5, 0.20, -0.007, False),    # spine groove
    (78, Zr(405), 8, 0.08, 0.006, True),      # erector spinae
    (90, Zr(500), 4, 0.05, -0.010, False),    # gluteal cleft
    (-55, Zr(162), 10, 0.035, 0.005, True),   # sternocleidomastoid
]
torso_rings = []
for i in range(len(rows) - 1, -1, -1):
    r = rows[i]
    mid = (back[i] + front[i]) / 2
    t = min(max((r - 530) / 18.0, 0.0), 1.0)
    cap = math.sqrt(max(1 - t * t, 0.04))          # rounded pelvis floor, hidden inside the thigh tops
    torso_rings.append(((0, -(mid - XS0) * S, z_of(r)), X, Y, torso_hw[i] * S * cap, torso_hw[i] * S * cap,
                        (mid - back[i]) * S * cap, (front[i] - mid) * S * cap, z_of(r), 0.0))
    if 500 <= r <= 548 and r % 8 == 0:
        print("TORDBG", r, round(torso_hw[i] * S * cap, 3), round((mid - back[i]) * S * cap, 3), round(-(mid - XS0) * S, 3))
loft(torso_rings, seg=60, bumps=torso_bumps)


# ------------------------------------------------------------------ ARMS + HANDS (rows 196-606)
def arm_side_spans(r):
    """Return (outer, inner) distances from CX for left and right arm/hand, averaged."""
    segs = front_segs(r)
    if not segs:
        return None
    left = [s for s in segs if s[1] < CX - 0]
    right = [s for s in segs if s[0] > CX + 0]
    out = []
    for side, group in (("L", left), ("R", right)):
        if r >= 540:                 # below the crotch: hand = outermost pieces beyond the legs
            group = [s for s in group if (CX - s[1] > 100) or (s[0] - CX > 100)] if group else []
        elif len(segs) >= 3:
            group = [s for s in group if not (s[0] <= CX <= s[1])]
            group = [group[0]] if side == "L" and group else ([group[-1]] if group else [])
        else:
            group = []
        if group:
            lo, hi = min(s[0] for s in group), max(s[1] for s in group)
            out.append((abs((lo if side == "L" else hi) - CX), abs((hi if side == "L" else lo) - CX)))
    if not out:
        return None
    return tuple(np.mean([o[k] for o in out]) for k in range(2))


rows = np.arange(196, 607, 2)
outer, inner = [], []
for r in rows:
    segs = front_segs(r)
    sp = arm_side_spans(r) if r >= 266 else None
    if r < 266:   # shoulder: outer edge from the full silhouette, inner edge estimated (blended to measured)
        lo, hi = min(s[0] for s in segs), max(s[1] for s in segs)
        o = ((CX - lo) + (hi - CX)) / 2
        outer.append(o); inner.append(o - 2 * ARM_HW_TOP * (1.0 + 0.25 * (r - 196) / 70) if r < 236 else np.nan)
    elif sp:
        outer.append(sp[0]); inner.append(sp[1])
    else:
        outer.append(np.nan); inner.append(np.nan)
outer = smooth(fill_nan(outer), 9); inner = smooth(fill_nan(inner), 9)
arm_bumps = [(-70, Zr(300), 30, 0.045, 0.005, False), (100, Zr(310), 35, 0.05, 0.004, False),
             (-20, Zr(288), 22, 0.012, -0.003, False), (-40, Zr(395), 30, 0.035, 0.004, False)]
TORSO_ROWS = np.arange(122, 549, 2)
TORSO_Y = -(((back + front) / 2) - XS0) * S              # torso centre line (y) per torso row
ARM_THICK = 1.08                                          # user 03/12: arms a little stronger


def torso_y(r):
    return float(np.interp(r, TORSO_ROWS, TORSO_Y))


def shoulder_drop(r):                                     # user 03/12: shoulders a little lower
    return -0.014 * (1.0 - min(max((r - 196) / 150.0, 0.0), 1.0))


ARM_CENTERS = {}
WRIST_ROW = 530
for s in (1, -1):
    rings = []
    for i in range(len(rows) - 1, -1, -1):
        r = rows[i]
        c = (outer[i] + inner[i]) / 2 * S
        hwa = max((outer[i] - inner[i]) / 2 * S, 0.006) * ARM_THICK
        a = min(max((r - 330) / 80.0, 0.0), 1.0)          # upper arm -> forearm, no seam
        # user 03/12: shoulders were too far forward -> follow the torso centre line (moved back)
        depth, yc = hwa * (1.08 - 0.08 * a), 0.55 * torso_y(min(r, 548)) + 0.004 - 0.010 * a
        hb = min(max((r - 512) / 36.0, 0.0), 1.0)          # wrist -> hand (seen edge-on), blended
        hb = hb * hb * (3 - 2 * hb)
        t = min(max((r - 528) / 70, 0.0), 1.0)
        hand_depth = (0.040 - 0.018 * t * t) * (1 - 0.4 * min(max((r - 590) / 10.0, 0.0), 1.0))
        depth = depth * (1 - 0.25 * hb) + hand_depth * 0.25 * hb   # HF03: round wrist, no paddle
        yc = yc * (1 - hb) + (0.55 * torso_y(548) - 0.012) * hb
        top_cap = min((r - 196) / 12.0, 1.0)  # round the deltoid top
        zc = z_of(r) + shoulder_drop(r)
        ARM_CENTERS[(s, int(r))] = Vector((s * c, yc, zc))
        if r > WRIST_ROW:          # HF03: the hand is modelled separately (palm + real fingers)
            continue
        rings.append(((s * c, yc, zc), s * X, Y, hwa * (0.55 + 0.45 * top_cap), hwa * (0.55 + 0.45 * top_cap),
                      depth * (0.55 + 0.45 * top_cap), depth * (0.55 + 0.45 * top_cap), z_of(r), 0.0))
    loft(rings, seg=28, bumps=arm_bumps)

# ------------------------------------------------------------------ LEGS (rows 528-926)
rows = np.arange(500, 927, 2)
l_out, l_in = [], []
for r in rows:
    segs = [s for s in front_segs(r) if (s[1] > CX - 115 and s[0] < CX + 115)]
    left = [s for s in segs if s[1] <= CX + 2]
    right = [s for s in segs if s[0] >= CX - 2]
    if r >= 540 and left and right:
        lo = min(s[0] for s in left); li = max(s[1] for s in left)
        ri_ = min(s[0] for s in right); ro = max(s[1] for s in right)
        l_out.append(((CX - lo) + (ro - CX)) / 2); l_in.append(((CX - li) + (ri_ - CX)) / 2)
    else:
        l_out.append(np.nan); l_in.append(np.nan)
l_in = np.array(l_in, dtype=float); l_out = np.array(l_out, dtype=float)
l_in[rows < 556] = np.nan
l_in[rows <= 532] = 4.0                                # legs merge into the pelvis, inner edge opens smoothly
# above the crotch the thigh tops follow the pelvis outline (front torso width)
for i, r in enumerate(rows):
    if r < 540:
        segs = front_segs(r)
        inner_segs = [s for s in segs if s[1] > CX - 115 and s[0] < CX + 115]
        if inner_segs:
            lo, hi = min(s[0] for s in inner_segs), max(s[1] for s in inner_segs)
            l_out[i] = ((CX - lo) + (hi - CX)) / 2 - 3
l_out = fill_nan(l_out); l_in = fill_nan(l_in)
l_out, l_in = smooth(l_out, 15), smooth(l_in, 15)
ext = [side_ext(r) for r in rows]
lb = np.array([e[0] if e else np.nan for e in ext], dtype=float)
lf = np.array([e[1] if e else np.nan for e in ext], dtype=float)
lb[rows < 548] = np.nan; lf[rows < 548] = np.nan
for i, r in enumerate(rows):          # above the crotch, thighs share the pelvis depth
    if r < 548:
        e = side_ext(r)
        if e:
            lb[i], lf[i] = e[0] + 3, e[1] - 3
# below 858 px the side view is hidden by UI: keep the last depth/width ratio and centre
lb, lf = fill_nan(lb), fill_nan(lf)
lb, lf = smooth(lb, 13), smooth(lf, 13)
ratio_last = ((lf - lb) / 2)[np.searchsorted(rows, 856)] / ((l_out - l_in) / 2)[np.searchsorted(rows, 856)]
leg_bumps = [(-90, Zr(612), 24, 0.10, 0.008, False), (-140, Zr(680), 20, 0.05, 0.010, False),
             (-25, Zr(622), 22, 0.12, 0.006, False), (-90, Zr(707), 20, 0.03, 0.006, False),
             (-160, Zr(705), 18, 0.03, -0.005, False), (145, Zr(776), 24, 0.06, 0.008, False),
             (40, Zr(770), 22, 0.05, 0.006, False)]
LEG_CENTERS, FOOT = {}, {}
for s in (1, -1):
    rings = []
    for i in range(len(rows) - 1, -1, -1):
        r = rows[i]
        c = (l_out[i] + l_in[i]) / 2 * S
        hwl = (l_out[i] - l_in[i]) / 2 * S
        if r <= 856:
            mid = (lb[i] + lf[i]) / 2; dep = (lf[i] - lb[i]) / 2 * S
        else:
            mid = (lb[i] + lf[i]) / 2; dep = hwl * ratio_last
        if r < 512:   # round the top of the thigh volume inside the pelvis
            k_top = math.sqrt(max(1 - ((512 - r) / 12.0) ** 2, 0.05))
            hwl *= k_top; dep *= k_top
        rings.append(((s * c, -(mid - XS0) * S, z_of(r)), s * X, Y, hwl, hwl, dep, dep, z_of(r), 0.0))
        LEG_CENTERS[(s, int(r))] = Vector((s * c, -(mid - XS0) * S, z_of(r)))
    loft(rings, seg=28, bumps=leg_bumps)
    # foot: lofted heel -> toe along -Y under the ankle
    ax = (l_out[-1] + l_in[-1]) / 2 * S
    ay = -((lb[-1] + lf[-1]) / 2 - XS0) * S
    FOOT[s] = (ax, ay)
    frows = [(0.045, 0.022, 0.022, 0.026, 0.040), (0.025, 0.033, 0.036, 0.034, 0.046),
             (-0.015, 0.039, 0.044, 0.036, 0.048), (-0.070, 0.045, 0.030, 0.028, 0.034),
             (-0.125, 0.048, 0.021, 0.019, 0.023), (-0.165, 0.044, 0.016, 0.015, 0.018),
             (-0.185, 0.026, 0.010, 0.010, 0.015)]
    foot = [((s * (ax + 0.004 + 0.035 * max(0, -y)), ay + y, zc), s * X, Z, fw, fw, top, bot, 0, 0.0)
            for (y, fw, top, bot, zc) in frows]
    loft(foot, seg=20)

# ------------------------------------------------------------------ MESH
me = bpy.data.meshes.new("HeroBody_Blockout03"); bm_all.to_mesh(me); bm_all.free()
obj = bpy.data.objects.new("HeroBody_Blockout03", me); scene.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj; obj.select_set(True)
rem = obj.modifiers.new("voxel_union", "REMESH"); rem.mode = "VOXEL"; rem.voxel_size = 0.0035
bpy.ops.object.modifier_apply(modifier=rem.name)
sh_x = (outer[0] + inner[0]) / 2 * S
junctions = []
for s in (1, -1):
    sy = 0.55 * torso_y(215)
    junctions += [((s * sh_x * 0.95, sy, Zr(215) - 0.010), 0.075), ((s * (inner[35] * S), sy, Zr(268)), 0.060),
                  ((s * 0.10, 0.0, Zr(540)), 0.090), ((s * 0.15, 0.03, Zr(500)), 0.06),
                  ((s * (l_out[-1] + l_in[-1]) / 2 * S, -0.0, Zr(925)), 0.045),
                  ((s * sh_x * 0.85, -0.06, Zr(250)), 0.050), ((s * sh_x * 0.85, 0.06, Zr(250)), 0.050)]
junctions += [((0, 0.0, Zr(540)), 0.06), ((0, 0.0, Zr(150)), 0.05), ((0, 0.03, Zr(140)), 0.05),
              ((0, -0.03, Zr(146)), 0.05)]
# hips/thighs are continuous by construction now: no fillet there (Laplacian fillets shrink and dig grooves)
junctions = [j for j in junctions if abs(j[0][2] - Zr(540)) > 0.02 and abs(j[0][2] - Zr(500)) > 0.02]
vg = obj.vertex_groups.new(name="junction_fillet")
for vtx in obj.data.vertices:
    wgt = max(math.exp(-((vtx.co - Vector(c)).length / rr) ** 2) for c, rr in junctions)
    if wgt > 0.02:
        vg.add([vtx.index], min(1.0, wgt * 1.3), "REPLACE")
sm1 = obj.modifiers.new("fillets", "SMOOTH"); sm1.factor = 1.0; sm1.iterations = 18; sm1.vertex_group = vg.name
sm2 = obj.modifiers.new("soften", "SMOOTH"); sm2.factor = 0.5; sm2.iterations = 4
for m in list(obj.modifiers):
    bpy.ops.object.modifier_apply(modifier=m.name)
d1 = obj.modifiers.new("collapse", "DECIMATE"); d1.ratio = FACES * 2 / len(obj.data.polygons)
d1.use_symmetry = True; d1.symmetry_axis = "X"
bpy.ops.object.modifier_apply(modifier=d1.name)
d2 = obj.modifiers.new("planes", "DECIMATE"); d2.decimate_type = "DISSOLVE"; d2.angle_limit = math.radians(ANGLE)
bpy.ops.object.modifier_apply(modifier=d2.name)
for p in obj.data.polygons:
    p.use_smooth = False
tris = sum(len(p.vertices) - 2 for p in obj.data.polygons)
obj.vertex_groups.remove(obj.vertex_groups["junction_fillet"])

# ================================================================== HF03 HANDS (palm + 4 fingers x 3 + thumb x 3)
# Relaxed hanging hand like the reference: palm faces the thigh, fingers gently curled, thumb in front.
HAND = {}          # joint chains per side, shared by geometry and skeleton


def hand_frame(s):
    W = ARM_CENTERS[(s, 528)]
    d = (ARM_CENTERS[(s, 600)] - ARM_CENTERS[(s, 528)]).normalized()          # distal
    n = Vector((-s, 0, 0)); n = (n - n.dot(d) * d).normalized()               # palm normal (medial)
    f = d.cross(n)
    if f.dot(Vector((0, -1, 0))) < 0:
        f = -f                                                                 # f = toward the front (index side)
    return W, d, f, n


def rot_about(v, axis, ang):
    return Matrix.Rotation(math.radians(ang), 3, axis) @ v


FINGERS = {   # name: (knuckle u, knuckle f, lengths, half-width, half-thickness, spread deg, curl MCP/PIP/DIP)
    "index":  (0.094, 0.030, (0.040, 0.025, 0.020), 0.0098, 0.0088, -5, (14, 24, 14)),
    "middle": (0.100, 0.010, (0.045, 0.028, 0.021), 0.0100, 0.0090, 0, (16, 26, 15)),
    "ring":   (0.097, -0.010, (0.042, 0.027, 0.020), 0.0094, 0.0084, 4, (18, 28, 16)),
    "pinky":  (0.087, -0.027, (0.033, 0.020, 0.018), 0.0082, 0.0075, 9, (22, 30, 18)),
}

hand_bm = bmesh.new()


def capsule(bm_target, p0, p1, w0, t0, w1, t1, fdir, ndir, seg=14, rings_n=5):
    """Tapered superelliptic capsule from p0 to p1 (w = half-width along f, t = half-thickness along n)."""
    bm = bmesh.new(); loops = []
    axis = (p1 - p0)
    L = axis.length
    a = axis.normalized()
    fu = (fdir - fdir.dot(a) * a).normalized(); nu = a.cross(fu)
    if nu.dot(ndir) < 0:
        nu = -nu
    for k in range(rings_n + 1):
        t = k / rings_n
        # rounded ends: shrink the first/last ring
        endk = 1.0
        if k == 0 or k == rings_n:
            endk = 0.45
        w = (w0 + (w1 - w0) * t) * endk; th = (t0 + (t1 - t0) * t) * endk
        c = p0 + axis * t + (a * (-0.35 * w0) if k == 0 else (a * (0.35 * w1) if k == rings_n else Vector()))
        loop = []
        for i in range(seg):
            ang = 2 * math.pi * i / seg
            cu, sv = math.cos(ang), math.sin(ang)
            eu = math.copysign(abs(cu) ** (2 / 2.3), cu); ev = math.copysign(abs(sv) ** (2 / 2.3), sv)
            loop.append(bm.verts.new(c + fu * (w * eu) + nu * (th * ev)))
        loops.append(loop)
    for A_, B_ in zip(loops, loops[1:]):
        for i in range(seg):
            j = (i + 1) % seg
            bm.faces.new((A_[i], A_[j], B_[j], B_[i]))
    bm.faces.new(list(reversed(loops[0]))); bm.faces.new(loops[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me_ = bpy.data.meshes.new("tmpc"); bm.to_mesh(me_); bm.free(); bm_target.from_mesh(me_); bpy.data.meshes.remove(me_)


for s, sx in ((1, "L"), (-1, "R")):
    W, d, f, n = hand_frame(s)
    P = lambda u, fv, nv=0.0: W + d * u + f * fv + n * nv
    chains = {}
    # palm: from inside the wrist to the knuckles
    capsule(hand_bm, P(-0.034, 0.0, -0.002), P(0.058, 0.002, 0.0), 0.026, 0.017, 0.040, 0.0165, f, n, seg=20, rings_n=6)
    capsule(hand_bm, P(0.050, 0.002, 0.0), P(0.093, 0.0, 0.0), 0.041, 0.0155, 0.040, 0.0135, f, n, seg=20, rings_n=4)
    capsule(hand_bm, P(0.010, 0.020, 0.008), P(0.050, 0.026, 0.009), 0.011, 0.010, 0.010, 0.008, f, n)   # thenar
    capsule(hand_bm, P(0.020, -0.024, 0.006), P(0.075, -0.026, 0.006), 0.010, 0.009, 0.009, 0.007, f, n)  # hypothenar
    for fname, (ku, kf, lens, hw_, ht_, spread, curl) in FINGERS.items():
        base = P(ku, kf, 0.0)
        meta0 = P(0.006, kf * 0.45, 0.0)
        direc = rot_about(d, n, spread)          # spread fingers slightly in the palm plane
        # curl toward the palm normal n (stable, monotonic)
        pts = [meta0, base]; cur = base; dirc = direc.copy()
        for k, (ln, cang) in enumerate(zip(lens, curl)):
            ax_ = dirc.cross(n).normalized()
            dirc = (Matrix.Rotation(math.radians(-cang), 3, ax_) @ dirc).normalized()
            if dirc.dot(n) < 0:      # make sure the curl closes toward the palm side
                dirc = (Matrix.Rotation(math.radians(2 * cang), 3, ax_) @ dirc).normalized()
            nxt = cur + dirc * ln
            pts.append(nxt); cur = nxt
        chains[fname] = pts
        tw = [hw_, hw_ * 0.9, hw_ * 0.8, hw_ * 0.68]
        tt = [ht_, ht_ * 0.9, ht_ * 0.8, ht_ * 0.66]
        for k in range(3):
            capsule(hand_bm, pts[k + 1], pts[k + 2], tw[k], tt[k], tw[k + 1], tt[k + 1], f, n)
    # thumb: carpometacarpal in front of the palm, pointing distal-front, curling medially
    t0 = P(0.010, 0.022, 0.010)
    tdir = (d * 0.75 + f * 0.55 + n * 0.30).normalized()
    pts = [t0]; cur = t0; dirc = tdir
    for ln, cang in zip((0.042, 0.032, 0.026), (0, 18, 16)):
        ax_ = dirc.cross(n).normalized()
        dirc = (Matrix.Rotation(math.radians(-cang), 3, ax_) @ dirc).normalized()
        if dirc.dot(n) < 0 and cang:
            dirc = (Matrix.Rotation(math.radians(2 * cang), 3, ax_) @ dirc).normalized()
        nxt = cur + dirc * ln; pts.append(nxt); cur = nxt
    chains["thumb"] = pts
    tw = [0.0125, 0.0112, 0.0100, 0.0078]; tt = [0.0115, 0.0100, 0.0090, 0.0070]
    for k in range(3):
        capsule(hand_bm, pts[k], pts[k + 1], tw[k], tt[k], tw[k + 1], tt[k + 1], f, n)
    HAND[s] = {"W": W, "d": d, "f": f, "n": n, "chains": chains}

hand_me = bpy.data.meshes.new("HeroHands"); hand_bm.to_mesh(hand_me); hand_bm.free()
hands = bpy.data.objects.new("HeroHands", hand_me); scene.collection.objects.link(hands)
bpy.ops.object.select_all(action="DESELECT"); bpy.context.view_layer.objects.active = hands; hands.select_set(True)
hr = hands.modifiers.new("vox", "REMESH"); hr.mode = "VOXEL"; hr.voxel_size = 0.0012
hs = hands.modifiers.new("sm", "SMOOTH"); hs.factor = 0.5; hs.iterations = 4
for m in list(hands.modifiers):
    bpy.ops.object.modifier_apply(modifier=m.name)
hd1 = hands.modifiers.new("collapse", "DECIMATE"); hd1.ratio = 2600 / max(len(hands.data.polygons), 1)
hd1.use_symmetry = True; hd1.symmetry_axis = "X"
bpy.ops.object.modifier_apply(modifier=hd1.name)
hd2 = hands.modifiers.new("planes", "DECIMATE"); hd2.decimate_type = "DISSOLVE"; hd2.angle_limit = math.radians(ANGLE)
bpy.ops.object.modifier_apply(modifier=hd2.name)
hand_faces = len(hands.data.polygons)
bpy.ops.object.select_all(action="DESELECT")
hands.select_set(True); obj.select_set(True); bpy.context.view_layer.objects.active = obj
bpy.ops.object.join()
for p in obj.data.polygons:
    p.use_smooth = False
tris = sum(len(p.vertices) - 2 for p in obj.data.polygons)
print("HANDS", {"hand_faces_both": hand_faces})

# ================================================================== SKELETON (user 03/12: as many joints as possible)
# Deform skeleton for animation: spine x5, neck x2, head, jaw, eyes, clavicles, upper arm + twist, forearm + twist,
# hand, 4 metacarpals, 4 fingers x 3 phalanges, thumb x 3, thigh + twist, shin + twist, foot, big toe, small toes.
# Roll convention: local Z points forward (-Y) on spine/limbs, so +X rotation = flexion toward the front.


def side_mid(r):
    e = side_ext(r)
    return -(((e[0] + e[1]) / 2) - XS0) * S if e else 0.0


def side_front(r):
    e = side_ext(r)
    return -(e[1] - XS0) * S if e else 0.0


arm_obj_data = bpy.data.armatures.new("HeroRig_Blockout03")
rig_obj = bpy.data.objects.new("HeroRig_Blockout03", arm_obj_data)
scene.collection.objects.link(rig_obj)
arm_obj_data.display_type = "STICK"
bpy.ops.object.select_all(action="DESELECT")
bpy.context.view_layer.objects.active = rig_obj; rig_obj.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
EB = arm_obj_data.edit_bones
FWD = Vector((0, -1, 0))


def bone(name, head, tail, parent=None, connect=False, deform=True, roll_to=FWD):
    b = EB.new(name)
    b.head, b.tail = Vector(head), Vector(tail)
    if (b.tail - b.head).length < 0.004:
        b.tail = b.head + Vector((0, 0, 0.004))
    b.align_roll(roll_to)
    b.use_deform = deform
    if parent:
        b.parent = EB[parent]; b.use_connect = connect
    return name


def spine_pt(r, back_bias=0.25):
    e = side_ext(min(max(r, 150), 548))
    mid = (e[0] + e[1]) / 2
    half = (e[1] - e[0]) / 2
    return Vector((0, -(mid - XS0) * S + back_bias * half * S, z_of(r)))


bone("root", (0, 0, 0), (0, -0.25, 0), deform=False, roll_to=Vector((0, 0, 1)))
p_pelvis = spine_pt(520)
bone("pelvis", p_pelvis, spine_pt(470), "root")
prev = "pelvis"
for k, (r0, r1) in enumerate([(470, 420), (420, 360), (360, 300), (300, 240), (240, 186)], start=1):
    prev = bone(f"spine_{k:02d}", spine_pt(r0), spine_pt(r1), prev, connect=True)
bone("neck_01", spine_pt(186, 0.1), spine_pt(160, 0.1), "spine_05", connect=False)
bone("neck_02", spine_pt(160, 0.1), spine_pt(136, 0.1), "neck_01", connect=True)
head_y = side_mid(80)
bone("head", Vector((0, spine_pt(136, 0.1).y, z_of(136))), Vector((0, head_y, z_of(24))), "neck_02", connect=True)
bone("jaw", Vector((0, head_y + 0.004, z_of(104))), Vector((0, side_front(136) + 0.012, z_of(140))), "head",
     roll_to=Vector((0, 0, -1)))
for s, sx in ((1, "L"), (-1, "R")):
    eye = Vector((s * 0.031, side_front(70) + 0.030, z_of(70)))
    bone(f"eye.{sx}", eye, eye + Vector((0, -0.03, 0)), "head", deform=False, roll_to=Vector((0, 0, 1)))

for s, sx in ((1, "L"), (-1, "R")):
    A = lambda r: ARM_CENTERS[(s, r)]
    sh, el, wr, kn, tip = A(222), A(372), A(522), A(566), A(602)
    bone(f"clavicle.{sx}", Vector((s * 0.022, spine_pt(190).y - 0.035, z_of(190) - 0.004)), sh, "spine_05")
    bone(f"upper_arm.{sx}", sh, el, f"clavicle.{sx}", connect=True)
    bone(f"upper_arm_twist.{sx}", sh.lerp(el, 0.5), el, f"upper_arm.{sx}")
    bone(f"forearm.{sx}", el, wr, f"upper_arm.{sx}", connect=True)
    bone(f"forearm_twist.{sx}", el.lerp(wr, 0.5), wr, f"forearm.{sx}")
    Hd = HAND[s]; palm_in = Hd["n"]                       # palms face the thighs (medial)
    hand_tip = Hd["W"] + Hd["d"] * 0.095
    bone(f"hand.{sx}", wr, hand_tip, f"forearm.{sx}", connect=True, roll_to=palm_in)
    for fname in ("index", "middle", "ring", "pinky"):
        pts = Hd["chains"][fname]
        bone(f"{fname}_meta.{sx}", pts[0], pts[1], f"hand.{sx}", roll_to=palm_in)
        for pi in range(1, 4):
            bone(f"{fname}_{pi:02d}.{sx}", pts[pi], pts[pi + 1],
                 f"{fname}_meta.{sx}" if pi == 1 else f"{fname}_{pi - 1:02d}.{sx}", connect=True, roll_to=palm_in)
    tp = Hd["chains"]["thumb"]
    bone(f"thumb_01.{sx}", tp[0], tp[1], f"hand.{sx}", roll_to=palm_in)
    bone(f"thumb_02.{sx}", tp[1], tp[2], f"thumb_01.{sx}", connect=True, roll_to=palm_in)
    bone(f"thumb_03.{sx}", tp[2], tp[3], f"thumb_02.{sx}", connect=True, roll_to=palm_in)

    L = lambda r: LEG_CENTERS[(s, r)]
    hip, knee, ank = L(548) + Vector((0, 0.004, 0.078)), L(712), L(918)   # HF03: anatomical hip joint height (was crotch level)
    bone(f"thigh.{sx}", hip, knee, "pelvis")
    bone(f"thigh_twist.{sx}", hip.lerp(knee, 0.5), knee, f"thigh.{sx}")
    bone(f"shin.{sx}", knee, ank, f"thigh.{sx}", connect=True)
    bone(f"shin_twist.{sx}", knee.lerp(ank, 0.5), ank, f"shin.{sx}")
    ax, ay = FOOT[s]
    ball = Vector((s * (ax + 0.004 + 0.035 * 0.125), ay - 0.125, 0.022))
    bone(f"foot.{sx}", ank, ball, f"shin.{sx}", connect=True, roll_to=Vector((0, 0, 1)))
    bone(f"toe_big.{sx}", ball + Vector((s * -0.020, 0, 0)), Vector((s * (ax - 0.010 + 0.035 * 0.185), ay - 0.188, 0.016)),
         f"foot.{sx}", roll_to=Vector((0, 0, 1)))
    bone(f"toes_small.{sx}", ball + Vector((s * 0.018, 0.004, 0)), Vector((s * (ax + 0.026 + 0.035 * 0.175), ay - 0.176, 0.014)),
         f"foot.{sx}", roll_to=Vector((0, 0, 1)))
    bone(f"heel.{sx}", Vector((s * ax, ay + 0.03, 0.035)), Vector((s * ax, ay + 0.055, 0.02)), f"foot.{sx}", deform=False,
         roll_to=Vector((0, 0, 1)))
bpy.ops.object.mode_set(mode="OBJECT")
n_bones = len(arm_obj_data.bones); n_deform = sum(1 for b in arm_obj_data.bones if b.use_deform)

# skin with automatic (heat) weights
bpy.ops.object.select_all(action="DESELECT")
obj.select_set(True); rig_obj.select_set(True); bpy.context.view_layer.objects.active = rig_obj
bpy.ops.object.parent_set(type="ARMATURE_AUTO")
unweighted = sum(1 for v in obj.data.vertices if not any(g.weight > 1e-4 for g in v.groups))
print("RIG", {"bones": n_bones, "deform": n_deform, "unweighted_verts": unweighted, "verts": len(obj.data.vertices)})


# ================================================================== HF03 RIG REFINEMENT: IK/FK controls, weights
bpy.context.view_layer.objects.active = rig_obj
bpy.ops.object.select_all(action="DESELECT"); rig_obj.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
EB = arm_obj_data.edit_bones
for s, sx in ((1, "L"), (-1, "R")):
    wr = EB[f"forearm.{sx}"].tail.copy(); el = EB[f"upper_arm.{sx}"].tail.copy()
    knee = EB[f"thigh.{sx}"].tail.copy(); ank = EB[f"shin.{sx}"].tail.copy()
    bone(f"hand_ik.{sx}", wr, wr + Vector((0, 0, -0.08)), "root", deform=False)
    bone(f"elbow_pole.{sx}", el + Vector((0, 0.40, 0)), el + Vector((0, 0.45, 0)), "root", deform=False)
    fb = EB[f"foot.{sx}"]
    b = EB.new(f"foot_ik.{sx}"); b.head, b.tail, b.roll = fb.head.copy(), fb.tail.copy(), fb.roll; b.use_deform = False
    b.parent = EB["root"]
    bone(f"knee_pole.{sx}", knee + Vector((0, -0.45, 0)), knee + Vector((0, -0.50, 0)), "root", deform=False)
bpy.ops.object.mode_set(mode="OBJECT")
PB = rig_obj.pose.bones
for pb in PB:
    pb.rotation_mode = "XYZ"
rig_obj["ik_legs"] = 1.0
rig_obj["ik_arms"] = 0.0


def add_ik(bone_name, target, pole, prop):
    c = PB[bone_name].constraints.new("IK")
    c.target = rig_obj; c.subtarget = target; c.pole_target = rig_obj; c.pole_subtarget = pole
    c.chain_count = 2; c.use_tail = True
    drv = c.driver_add("influence").driver
    drv.type = "AVERAGE"
    v = drv.variables.new(); v.name = "k"; v.targets[0].id_type = "OBJECT"; v.targets[0].id = rig_obj
    v.targets[0].data_path = f'["{prop}"]'
    return c


def rest_dist(names):
    bpy.context.view_layer.update()
    return sum((rig_obj.matrix_world @ PB[nm].head - rig_obj.matrix_world @ rig_obj.data.bones[nm].head_local).length +
               (rig_obj.matrix_world @ PB[nm].tail - rig_obj.matrix_world @ rig_obj.data.bones[nm].tail_local).length
               for nm in names)


POLES = {}
for s, sx in ((1, "L"), (-1, "R")):
    for chain, tgt, pole, prop, names in ((f"shin.{sx}", f"foot_ik.{sx}", f"knee_pole.{sx}", "ik_legs", [f"thigh.{sx}", f"shin.{sx}"]),
                                          (f"forearm.{sx}", f"hand_ik.{sx}", f"elbow_pole.{sx}", "ik_arms", [f"upper_arm.{sx}", f"forearm.{sx}"])):
        c = add_ik(chain, tgt, pole, prop)
        old = rig_obj[prop]; rig_obj[prop] = 1.0
        best = None
        for ang in range(-180, 181, 5):
            c.pole_angle = math.radians(ang)
            dd = rest_dist(names)
            if best is None or dd < best[0]:
                best = (dd, ang)
        c.pole_angle = math.radians(best[1]); rig_obj[prop] = old
        POLES[chain] = best
    cr = PB[f"foot.{sx}"].constraints.new("COPY_ROTATION")
    cr.target = rig_obj; cr.subtarget = f"foot_ik.{sx}"
    drv = cr.driver_add("influence").driver; drv.type = "AVERAGE"
    v = drv.variables.new(); v.targets[0].id_type = "OBJECT"; v.targets[0].id = rig_obj; v.targets[0].data_path = '["ik_legs"]'
bpy.context.view_layer.update()
print("POLES", {k: (round(v[0], 5), v[1]) for k, v in POLES.items()})

# weights: smooth all groups a little, normalise, dual-quaternion volume preservation
bpy.ops.object.select_all(action="DESELECT"); obj.select_set(True); bpy.context.view_layer.objects.active = obj
try:
    bpy.ops.object.mode_set(mode="WEIGHT_PAINT")
    bpy.ops.object.vertex_group_smooth(group_select_mode="BONE_DEFORM", factor=0.5, repeat=3, expand=0.0)
    bpy.ops.object.vertex_group_normalize_all(group_select_mode="BONE_DEFORM", lock_active=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    WSMOOTH = True
except Exception as e:
    print("WSMOOTH_FAILED", e); WSMOOTH = False
    try:
        bpy.ops.object.mode_set(mode="OBJECT")
    except Exception:
        pass
amod = [m for m in obj.modifiers if m.type == "ARMATURE"][0]
amod.use_deform_preserve_volume = True

# HF03 weight cleanup: arm/clavicle influence must not drag the rib cage, pecs or lats when the arm is raised
def vg_index(name):
    return obj.vertex_groups[name].index


SH_X = abs(rig_obj.data.bones["upper_arm.L"].head_local.x)
Z_ARMPIT = z_of(268)
moved = 0
for vtx in obj.data.vertices:
    ax = abs(vtx.co.x); sx = "L" if vtx.co.x >= 0 else "R"
    ws = {obj.vertex_groups[g.group].name: g for g in vtx.groups}
    give = 0.0
    k_arm = min(max((ax - (SH_X - 0.075)) / 0.055, 0.0), 1.0)       # 0 inside the rib cage, 1 at the joint
    for nm in (f"upper_arm.{sx}", f"upper_arm_twist.{sx}"):
        if nm in ws and k_arm < 1.0 and vtx.co.z < Z_ARMPIT + 0.12:
            old = ws[nm].weight; ws[nm].weight = old * k_arm; give += old - old * k_arm
    k_cl = min(max((ax - 0.06) / 0.06, 0.0), 1.0) * (1.0 if vtx.co.z > Z_ARMPIT - 0.02 else 0.3)
    nm = f"clavicle.{sx}"
    if nm in ws and k_cl < 1.0:
        old = ws[nm].weight; ws[nm].weight = old * k_cl; give += old - old * k_cl
    if give > 1e-5:
        tgt = "spine_05" if vtx.co.z > z_of(250) else "spine_04"
        obj.vertex_groups[tgt].add([vtx.index], give, "ADD"); moved += 1
bpy.ops.object.mode_set(mode="WEIGHT_PAINT")
bpy.ops.object.vertex_group_normalize_all(group_select_mode="BONE_DEFORM", lock_active=False)
bpy.ops.object.mode_set(mode="OBJECT")
print("WCLEAN", {"vertices_adjusted": moved})

# HF03 hip fix: the lower pelvis surface must follow the thighs (otherwise it hangs like a skirt when the legs swing)
Z_HIP_TOP, Z_CROTCH = z_of(500), z_of(548)
hip_moved = 0
for vtx in obj.data.vertices:
    z = vtx.co.z
    if not (z_of(575) < z < Z_HIP_TOP) or abs(vtx.co.x) < 0.012:
        continue
    t = min(max((Z_HIP_TOP - z) / (Z_HIP_TOP - Z_CROTCH), 0.0), 1.0) ** 0.8
    sx = "L" if vtx.co.x >= 0 else "R"
    ws = {obj.vertex_groups[g.group].name: g for g in vtx.groups}
    give = 0.0
    for nm in ("pelvis", "spine_01"):
        if nm in ws:
            old = ws[nm].weight; ws[nm].weight = old * (1 - 0.85 * t); give += old * 0.85 * t
    if give > 1e-5:
        obj.vertex_groups[f"thigh.{sx}"].add([vtx.index], give, "ADD"); hip_moved += 1
bpy.ops.object.mode_set(mode="WEIGHT_PAINT")
bpy.ops.object.vertex_group_smooth(group_select_mode="BONE_DEFORM", factor=0.5, repeat=2, expand=0.0)
bpy.ops.object.vertex_group_normalize_all(group_select_mode="BONE_DEFORM", lock_active=False)
bpy.ops.object.mode_set(mode="OBJECT")
print("HIPFIX", {"vertices_adjusted": hip_moved})
n_bones = len(arm_obj_data.bones); n_deform = sum(1 for b in arm_obj_data.bones if b.use_deform)
print("RIG2", {"bones": n_bones, "deform": n_deform, "wsmooth": WSMOOTH})

# ================================================================== LOOK
mat = bpy.data.materials.new("hf03_clay"); mat.use_nodes = True
b = mat.node_tree.nodes.get("Principled BSDF")
b.inputs["Base Color"].default_value = (0.46, 0.44, 0.43, 1); b.inputs["Roughness"].default_value = 0.7
obj.data.materials.clear(); obj.data.materials.append(mat)
world = bpy.data.worlds.new("dark"); scene.world = world; world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.010, 0.010, 0.012, 1)
lrig = bpy.data.objects.new("LightRig", None); scene.collection.objects.link(lrig)
ltgt = bpy.data.objects.new("LightTarget", None); ltgt.location = (0, 0, 1.0); scene.collection.objects.link(ltgt)
for (nm, loc, e, size) in [("key", (-2.4, -2.6, 3.2), 200, 1.6), ("fill", (3.0, -2.2, 1.2), 20, 3.0),
                           ("rim", (1.8, 3.0, 2.8), 160, 1.5)]:
    l = bpy.data.lights.new(nm, "AREA"); l.energy = e; l.size = size
    o = bpy.data.objects.new(nm, l); o.location = loc; o.parent = lrig; scene.collection.objects.link(o)
    c = o.constraints.new("TRACK_TO"); c.target = ltgt
for eng in ("BLENDER_EEVEE", "BLENDER_EEVEE_NEXT"):
    try:
        scene.render.engine = eng; break
    except TypeError:
        pass
scene.view_settings.view_transform = "Standard"
cd = bpy.data.cameras.new("cam"); cd.type = "ORTHO"
cam = bpy.data.objects.new("cam", cd); scene.collection.objects.link(cam); scene.camera = cam

SRC = os.path.join(OUT, "hero_foundation03.blend")
bpy.ops.wm.save_as_mainfile(filepath=SRC)
print("SAVED", SRC, {"faces": len(obj.data.polygons), "tris": tris, "verts": len(obj.data.vertices),
                     "dims": tuple(round(v, 3) for v in obj.dimensions)})
