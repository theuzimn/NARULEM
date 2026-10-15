"""Conservative Blender AUTHORING clearance for the greatsword pilot only.

Public API: volumes(rig), inspect(scene, rig), add_guides(rig).
All distances are metres; all reported points are world coordinates. Convex
envelopes contain the actual evaluated geometry, rather than reduced skeleton
capsules. SAT covers face normals AND edge cross products; a fully contained
weapon is a collision too. ``minClearance`` is signed SAT clearance (a lower
bound on Euclidean distance when positive), not a nearest-surface distance.

Only intersections wholly inside named joint neighbourhoods or the two grip
neighbourhoods are exempt. No hand, limb or adjacent-body pair is skipped.
Exceptions are reported separately and their complete intersection vertices
are checked; one witness near a joint cannot excuse penetration elsewhere.

Loose cloth, hanging pouch and loose hair are not anatomy. Head includes face,
ears and rigid hair cap; clothing fitted to the limbs/torso is included.
This is a conservative geometric gate, not aesthetic/pixel approval or a
continuous collision detector. Sample saved actions at subframes separately.
No meshes, bones, actions, gameplay data or source files are changed by inspect.
"""
import itertools
import math
from dataclasses import dataclass

import bpy
import bmesh
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

V = Vector
EPS = 2e-6
CONTACT_EPS = 2e-5  # numerical contact tolerance: 0.02 mm, not visual clearance
GUIDE_PREFIX = 'CLEARANCE04 | '


@dataclass
class Volume:
    name: str
    category: str
    bone: str
    vertices: np.ndarray
    faces: tuple
    edges: tuple
    normals: np.ndarray
    directions: np.ndarray
    planes: np.ndarray
    source_meshes: tuple
    bvh: object = None

    @property
    def center(self):
        return self.vertices.mean(axis=0)

    @property
    def bounds(self):
        return self.vertices.min(axis=0), self.vertices.max(axis=0)


def _unique_axes(rows):
    rows = np.asarray(rows, dtype=float).reshape((-1, 3))
    lengths = np.linalg.norm(rows, axis=1)
    rows = rows[lengths > 1e-8] / lengths[lengths > 1e-8, None]
    if not len(rows):
        return rows
    # Signs do not matter for SAT. Round only for deduplication, not geometry.
    first = np.argmax(np.abs(rows) > 1e-7, axis=1)
    rows *= np.where(rows[np.arange(len(rows)), first] < 0, -1., 1.)[:, None]
    _, indices = np.unique(np.round(rows, 6), axis=0, return_index=True)
    return rows[np.sort(indices)]


def _hull(name, category, bone, points, sources):
    bm = bmesh.new()
    for p in points:
        bm.verts.new(tuple(p))
    bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=1e-7)
    bmesh.ops.convex_hull(bm, input=list(bm.verts), use_existing_faces=False)
    used = {v for f in bm.faces for v in f.verts}
    verts = list(used)
    indices = {v: i for i, v in enumerate(verts)}
    points = np.asarray([tuple(v.co) for v in verts], dtype=float)
    faces = tuple(tuple(indices[v] for v in f.verts) for f in bm.faces)
    edges = tuple(sorted({tuple(sorted((indices[e.verts[0]], indices[e.verts[1]])))
                          for f in bm.faces for e in f.edges}))
    center = points.mean(axis=0)
    # Same face/support calculation in batches, without thousands of scalar
    # NumPy dispatches per frame. No face, edge or body volume is omitted.
    triangles = points[np.asarray([f[:3] for f in faces])]
    plane_normals = np.cross(triangles[:,1]-triangles[:,0],triangles[:,2]-triangles[:,0])
    lengths = np.linalg.norm(plane_normals,axis=1)
    valid = lengths >= 1e-10
    plane_normals = plane_normals[valid]/lengths[valid,None]
    inward = np.sum(plane_normals*(triangles[valid,0]-center),axis=1)<0
    plane_normals[inward]*=-1
    # Support maxima contain every vertex even for noisy almost-coplanar faces.
    planes = np.column_stack((plane_normals,np.max(points @ plane_normals.T,axis=0)))
    _, keep = np.unique(np.round(planes, 7), axis=0, return_index=True)
    planes = planes[np.sort(keep)]
    normals = _unique_axes(planes[:, :3])
    directions = _unique_axes([points[b]-points[a] for a, b in edges])
    bm.free()
    bvh = BVHTree.FromPolygons(points.tolist(), faces, all_triangles=False, epsilon=0.)
    return Volume(name, category, bone, points, faces, edges, normals,
                  directions, planes, tuple(sorted(sources)), bvh)


def _objects(rig):
    """Only the specified rig's body and its weapon; ignore diagnostic guides."""
    for obj in bpy.context.scene.objects:
        if obj.type != 'MESH' or obj.name.startswith(GUIDE_PREFIX):
            continue
        if any(m.type == 'ARMATURE' and m.object == rig for m in obj.modifiers):
            yield obj, 'body'
        elif obj.parent and obj.parent.name == 'weapon_root':
            yield obj, 'weapon'


def _split(points, edges, rest, height, above):
    """Clip at the rest waist ring, interpolating evaluated crossing edges.

    This partitions the actual torso instead of discarding vertices or making
    the abdomen narrower. Both sections share every cut-boundary point.
    """
    keep = [i for i, p in enumerate(rest) if (p[2] >= height if above else p[2] <= height)]
    output = [points[i] for i in keep]
    for a, b in edges:
        za, zb = rest[a][2], rest[b][2]
        if (za-height)*(zb-height) < 0:
            t = (height-za)/(zb-za)
            output.append(points[a]*(1-t)+points[b]*t)
    return output


def volumes(rig):
    """Return conservative convex ``Volume`` objects in evaluated world space.

    Names: head, neck, thorax, abdomen, pelvis; upper_arm/forearm/hand/thigh/
    shin/foot .R/.L; weapon.blade/guard/handle/pommel. Geometry is rebuilt from
    evaluated vertices so weighted torso deformation and manual mesh edits
    cannot silently invalidate fixed proxy dimensions.
    """
    bpy.context.view_layer.update()
    depsgraph = bpy.context.evaluated_depsgraph_get()
    groups = {}

    def add(name, category, bone, points, source):
        entry = groups.setdefault(name, {'category': category, 'bone': bone, 'points': [], 'sources': set()})
        entry['points'].extend(points)
        entry['sources'].add(source)

    for obj, category in _objects(rig):
        evaluated = obj.evaluated_get(depsgraph)
        mesh = evaluated.to_mesh()
        try:
            points = [np.asarray(evaluated.matrix_world @ v.co, dtype=float) for v in mesh.vertices]
            if category == 'weapon':
                label = obj.name.lower()
                part = 'blade' if 'blade' in label else 'guard' if 'guard' in label else 'pommel' if 'pommel' in label else 'handle'
                if part == 'handle':
                    # Existing graybox has no separate pommel. Cover its last
                    # 35 mm explicitly, without adding or changing geometry.
                    local = [v.co for v in obj.data.vertices]
                    edges = [tuple(e.vertices) for e in obj.data.edges]
                    cut = min(v.z for v in local) + .035
                    for name, above in [('handle', True), ('pommel', False)]:
                        add('weapon.'+name, 'weapon', '', _split(points, edges, local, cut, above), obj.name)
                else:
                    add('weapon.'+part, 'weapon', '', points, obj.name)
                continue
            names = {g.name for g in obj.vertex_groups}
            if names & {'spine_lower', 'spine_upper'}:
                rest = [obj.matrix_world @ v.co for v in obj.data.vertices]
                edges = [tuple(e.vertices) for e in obj.data.edges]
                cut = rig.data.bones['spine_upper'].head_local.z
                for name, bone, above in [('abdomen', 'spine_lower', False), ('thorax', 'spine_upper', True)]:
                    add(name, 'body', bone, _split(points, edges, rest, cut, above), obj.name)
                continue
            if len(names) != 1:
                continue  # explicitly excluded secondary loose hair/cloth
            bone = next(iter(names))
            if bone == 'head': name = 'head'
            elif bone in {'neck', 'chest'}: name = 'neck'
            elif bone == 'pelvis': name = 'pelvis'
            elif bone.startswith(('upper_arm.', 'forearm.', 'hand.', 'thigh.', 'shin.', 'foot.')): name = bone
            else: continue
            add(name, 'body', bone, points, obj.name)
        finally:
            evaluated.to_mesh_clear()
    return [_hull(name, g['category'], g['bone'], g['points'], g['sources'])
            for name, g in sorted(groups.items()) if len(g['points']) >= 4]


def _sat(a, b, full=True):
    axes = np.concatenate((a.normals, b.normals))
    def evaluate(rows):
        pa=a.vertices @ rows.T;pb=b.vertices @ rows.T
        gaps=np.maximum(pb.min(axis=0)-pa.max(axis=0),pa.min(axis=0)-pb.max(axis=0))
        index=int(np.argmax(gaps));return float(gaps[index]),rows[index]
    best,axis=evaluate(axes)
    if not full or best>=0:return best,axis
    # A positive separating axis is already a proof. Stream edge axes so a
    # separated pair never allocates all vertex×edge projections at once.
    for start in range(0,len(a.directions),8):
        cross=np.cross(a.directions[start:start+8,None,:],b.directions[None,:,:]).reshape((-1,3))
        rows=_unique_axes(cross)
        if not len(rows):continue
        gap,candidate=evaluate(rows)
        if gap>best:best,axis=gap,candidate
        if best>=0:return best,axis
    return best,axis


def transform_volume(volume, matrix, name=None):
    """Rigid-transform an already extracted hull for inexpensive IK search.

    ``matrix`` maps old world coordinates to candidate world coordinates.
    Full hull reconstruction/evaluation is unnecessary. Only rigid transforms
    are accepted; this must not become a way to shrink a clearance proxy.
    """
    rotation = np.asarray(matrix.to_3x3(), dtype=float)
    if not np.allclose(rotation.T @ rotation, np.eye(3), atol=1e-5):
        raise ValueError('Clearance transforms must preserve dimensions')
    translation = np.asarray(matrix.translation, dtype=float)
    vertices = volume.vertices @ rotation.T + translation
    normals = volume.planes[:, :3] @ rotation.T
    planes = np.column_stack((normals, volume.planes[:, 3] + normals @ translation))
    return Volume(name or volume.name, volume.category, volume.bone, vertices,
                  volume.faces, volume.edges, volume.normals @ rotation.T,
                  volume.directions @ rotation.T, planes, volume.source_meshes,
                  BVHTree.FromPolygons(vertices.tolist(), volume.faces, epsilon=0.))


def pair_clearance(a, b, exact_depth=False):
    """Fast candidate check, returning ``(signed_clearance, axis)``.

    Triangle BVH + containment certifies intersection. Face-axis penetration
    is a conservative upper bound on depth (set exact_depth for full SAT).
    Face-separated pairs use a valid separation lower bound. The rarer
    edge-separated pair falls through to complete SAT. No false PASS from
    considering face normals alone, and no expensive edge SAT for confirmed
    deep collisions during IK pole search.
    """
    gap, axis = _sat(a, b, full=False)
    if gap >= 0:
        return gap, axis
    intersects = bool(a.bvh.overlap(b.bvh)) or bool(_inside(a.vertices[:1], b)[0]) or bool(_inside(b.vertices[:1], a)[0])
    return _sat(a, b, full=True) if exact_depth or not intersects else (gap, axis)


def _inside(points, volume):
    points = np.asarray(points).reshape((-1, 3))
    return np.all(points @ volume.planes[:, :3].T <= volume.planes[:, 3]+EPS, axis=1)


def _intersection(a, b):
    """All convex-intersection vertices, also when one hull contains the other."""
    result = [*a.vertices[_inside(a.vertices, b)], *b.vertices[_inside(b.vertices, a)]]
    for source, target in [(a, b), (b, a)]:
        if not source.edges: continue
        starts = source.vertices[[e[0] for e in source.edges]]
        ends = source.vertices[[e[1] for e in source.edges]]
        d = ends-starts
        denominator = d @ target.planes[:, :3].T
        numerator = target.planes[:, 3]-starts @ target.planes[:, :3].T
        with np.errstate(divide='ignore', invalid='ignore'):
            t = numerator/denominator
        valid = (np.abs(denominator)>1e-10) & (t >= -EPS) & (t <= 1+EPS)
        ei, pi = np.where(valid)
        candidates = starts[ei]+d[ei]*t[ei, pi, None]
        result.extend(candidates[_inside(candidates, target)])
    if not result: return np.empty((0, 3))
    return np.unique(np.round(result, 7), axis=0)


def _joint_zones(rig):
    result = {}
    bones = rig.pose.bones

    def sphere(a, b, bone, endpoint, radius):
        p = rig.matrix_world @ getattr(bones[bone], endpoint)
        result[frozenset((a, b))] = {'kind': 'joint_sphere', 'center': np.asarray(p), 'radiusM': radius}

    for side in ('R', 'L'):
        arm, fore, hand = [n+'.'+side for n in ('upper_arm', 'forearm', 'hand')]
        thigh, shin, foot = [n+'.'+side for n in ('thigh', 'shin', 'foot')]
        # Bulky shoulder sleeve + torso collar share the first ~0.11 m;
        # The actual fitted shoulder-cap seam reaches 0.16311 m in the low
        # ready pose. A 0.170 m neighbourhood still excludes the distal arm.
        sphere('thorax', arm, arm, 'head', .170)
        # The rigid elbow cap seam reaches 0.111975 m in a bent pose.
        # Only this adjacent pair is eligible; distal overlap stays forbidden.
        sphere(arm, fore, fore, 'head', .115)
        sphere(fore, hand, hand, 'head', .085)
        # Rest meshes overlap for 0.17 m along the upper trouser leg; the
        # measured farthest shared point is 0.198 m from its hip joint.
        # With the thigh roll following the hip, the fitted trouser seam
        # reaches 0.21740 m in the weight-transfer pose (0.455 m femur).
        # These are local clothing joins; distal thigh remains an obstacle.
        sphere('pelvis', thigh, thigh, 'head', .225)
        # The waist/trouser seam reaches 0.17155 m in that pose. This does
        # not exempt abdomen versus hands, forearms, weapons or opposite legs.
        sphere('abdomen', thigh, thigh, 'head', .185)
        sphere('neck', arm, arm, 'head', .145)
        sphere(thigh, shin, shin, 'head', .130)
        sphere(shin, foot, foot, 'head', .170)
    # Existing collar/head seam measures 0.18037 m at the side preparation.
    sphere('head', 'neck', 'head', 'head', .185)
    sphere('neck', 'thorax', 'chest', 'head', .215)
    # The wide continuous waist/lumbar joins require a local band, not a sphere
    # large enough to excuse the whole torso. Limits are in posed bone space.
    for a, b, bone, lo, hi in [('pelvis', 'abdomen', 'spine_lower', -.050, .105),
                             ('abdomen', 'thorax', 'spine_upper', -.035, .035)]:
        inv = (rig.matrix_world @ bones[bone].matrix).inverted()
        result[frozenset((a, b))] = {'kind': 'joint_band', 'inverse': inv, 'yRangeM': [lo, hi], 'radiusM': .31}
    return result


def _exception(a, b, points, rig, zones):
    if not len(points): return None
    zone = zones.get(frozenset((a.name, b.name)))
    if zone:
        if zone['kind'] == 'joint_sphere':
            valid = np.all(np.linalg.norm(points-zone['center'], axis=1) <= zone['radiusM']+EPS)
        else:
            local = np.asarray([zone['inverse'] @ V(tuple(p)) for p in points])
            lo, hi = zone['yRangeM']
            valid = (np.all(local[:, 1] >= lo-EPS) and np.all(local[:, 1] <= hi+EPS)
                     and np.all(np.linalg.norm(local[:, [0, 2]], axis=1) <= zone['radiusM']+EPS))
        if valid:
            return {'type': zone['kind'], 'radiusM': zone['radiusM'], 'allIntersectionVerticesInside': True,
                    **({'yRangeM': zone['yRangeM']} if 'yRangeM' in zone else {'center': zone['center'].tolist()})}
    hand = a if a.name.startswith('hand.') else b if b.name.startswith('hand.') else None
    weapon = a if a.category == 'weapon' else b if b.category == 'weapon' else None
    if hand and weapon and weapon.name in ('weapon.handle', 'weapon.pommel'):
        grip_name = 'grip_primary' if hand.name.endswith('.R') else 'grip_secondary'
        grip = bpy.data.objects.get(grip_name)
        if grip:
            center = np.asarray(grip.matrix_world.translation)
            # Local palm-on-handle contact only. Blade/guard and forearms never
            # inherit this exception, and handle through torso is always tested.
            if np.all(np.linalg.norm(points-center, axis=1) <= .080+EPS):
                return {'type': 'palm_handle', 'grip': grip_name, 'radiusM': .080,
                        'center': center.tolist(), 'allIntersectionVerticesInside': True}
    return None


def inspect(scene, rig, detail=True):
    """Inspect one evaluated pose; report collisions, permitted local contacts.

    ``depthM`` is convex-envelope SAT penetration depth. ``points`` are complete
    intersection-polytope vertices, not hand-picked witness points. Positive
    ``minClearance`` is a conservative separation bound over all nonexempt pairs.
    Weapon components belong to one rigid object and are not tested internally.
    """
    hulls = volumes(rig)
    required = {'head', 'thorax', 'abdomen', 'pelvis', 'weapon.blade', 'weapon.guard', 'weapon.handle', 'weapon.pommel'}
    required.update(name+'.'+side for name in ('upper_arm','forearm','hand','thigh','shin','foot') for side in ('R','L'))
    if not required.issubset({v.name for v in hulls}):
        raise ValueError('Missing required clearance geometry: '+str(sorted(required-{v.name for v in hulls})))
    return inspect_volumes(hulls, rig, detail=detail, scene=scene)


def inspect_volumes(hulls, rig, detail=False, scene=None, focus=None, zones=None):
    """Inspect cached/transformed volumes without reevaluating the body meshes.

    IK search can replace arm volumes in a full cached list and pass
    ``focus={'upper_arm.R','forearm.R'}`` to test only pairs touching that set.
    A subset is permitted; the caller is responsible for including all relevant
    obstacles. ``zones`` optionally supplies the same local joint rules with
    candidate joint centers during IK search; the final inspector always uses
    joint locations from the evaluated rig. This search helper is not a complete-pose approval: ``inspect``
    requires the complete anatomy/weapon and should gate final saved samples.
    """
    scene = scene or bpy.context.scene
    zones = _joint_zones(rig) if zones is None else zones
    collisions, contacts = [], []
    minimum, nearest = math.inf, None
    tested = 0
    for a, b in itertools.combinations(hulls, 2):
        if a.category == b.category == 'weapon': continue
        if focus is not None and a.name not in focus and b.name not in focus: continue
        tested += 1
        alo, ahi = a.bounds; blo, bhi = b.bounds
        aabb_gap = float(np.max(np.maximum(blo-ahi, alo-bhi)))
        # AABB separation is already a valid lower bound. Evaluate full SAT
        # near contact and whenever it can improve the closest-pair report.
        if aabb_gap > .03 and aabb_gap > minimum:
            continue
        clearance, axis = pair_clearance(a, b)
        possible_contact = (frozenset((a.name, b.name)) in zones
                            or ((a.name.startswith('hand.') or b.name.startswith('hand.'))
                                and (a.name in ('weapon.handle','weapon.pommel') or b.name in ('weapon.handle','weapon.pommel'))))
        points = _intersection(a, b) if clearance < -CONTACT_EPS and (detail or possible_contact) else np.empty((0, 3))
        exempt = _exception(a, b, points, rig, zones) if len(points) else None
        record = {'pair': [a.name, b.name], 'depthM': max(0., -clearance),
                  'clearanceM': clearance, 'points': points.tolist() if detail else [], 'axis': axis.tolist()}
        if exempt:
            record['exception'] = exempt
            contacts.append(record)
            continue
        if clearance < minimum: minimum, nearest = clearance, [a.name, b.name]
        if clearance < -CONTACT_EPS:
            record['exceptionChecked'] = True
            record['intersectionVertexCount'] = len(points)
            collisions.append(record)
    collisions.sort(key=lambda row: -row['depthM'])
    return {'frame': scene.frame_current+scene.frame_subframe, 'units': 'metres',
            'method': 'evaluated convex envelopes; face SAT + triangle BVH/containment + edge SAT fallback; local exemptions',
            'depthMeaning': 'conservative SAT face-axis penetration upper bound, not exact mesh depth',
            'minClearance': minimum if math.isfinite(minimum) else None,
            'minClearanceMeaning': 'signed SAT separation; positive is a lower bound on Euclidean distance',
            'nearestPair': nearest, 'collisions': collisions, 'contacts': contacts,
            'volumeCount': len(hulls), 'testedPairs': tested, 'contactToleranceM': CONTACT_EPS}


def _live_torso_guide(rig, sources, label='torso (thorax + abdomen)'):
    """Persistent GN envelope of both weighted torso sections, rebuilt by Blender.

    Object Info consumes evaluated source geometry after skinning. A single
    convex envelope for the joined torso is intentionally conservative across
    bends; inspect subdivides it into the tighter thorax/abdomen envelopes.
    """
    name = GUIDE_PREFIX+label
    obj = bpy.data.objects.get(name)
    if obj is None:
        obj = bpy.data.objects.new(name, bpy.data.meshes.new(name))
        bpy.context.scene.collection.objects.link(obj)
    obj.parent = rig; obj.parent_type = 'OBJECT'; obj.parent_bone = ''
    obj.matrix_parent_inverse = Matrix.Identity(4); obj.matrix_basis = Matrix.Identity(4)
    modifier = obj.modifiers.get('Evaluated torso envelope') or obj.modifiers.new('Evaluated torso envelope', 'NODES')
    node_group = bpy.data.node_groups.get(name) or bpy.data.node_groups.new(name, 'GeometryNodeTree')
    node_group.nodes.clear()
    if not list(node_group.interface.items_tree):
        node_group.interface.new_socket(name='Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry')
    output = node_group.nodes.new('NodeGroupOutput')
    join = node_group.nodes.new('GeometryNodeJoinGeometry')
    convex = node_group.nodes.new('GeometryNodeConvexHull')
    for source in sources:
        info = node_group.nodes.new('GeometryNodeObjectInfo')
        info.transform_space = 'RELATIVE'
        info.inputs['Object'].default_value = bpy.data.objects[source]
        info.inputs['As Instance'].default_value = False
        node_group.links.new(info.outputs['Geometry'], join.inputs['Geometry'])
    node_group.links.new(join.outputs['Geometry'], convex.inputs['Geometry'])
    node_group.links.new(convex.outputs['Convex Hull'], output.inputs['Geometry'])
    modifier.node_group = node_group
    obj.hide_render = True; obj.hide_set(False); obj.display_type = 'WIRE'; obj.show_in_front = True
    obj.color = (.03, .85, 1., 1.); obj['authoring_only'] = True
    obj['clearance_shape'] = 'Persistent evaluated Geometry Nodes convex envelope; conservative across bends'
    obj['source_meshes'] = list(sources)
    return obj


def add_guides(rig):
    """Create/update viewport-only wire proxies, parented to their owner bones.

    Each guide is independent and hidden in renders. Rigid parts are bone
    parented. The weighted thorax+abdomen use one persistent Geometry Nodes
    envelope from evaluated meshes, so it stays conservative after reopening
    or changing actions without a Python handler. Collision inspect uses two
    tighter torso regions and never depends on guides. No rig edits are made.
    """
    result = []
    hulls = volumes(rig)
    torso_sources = sorted({s for v in hulls if v.name in ('thorax','abdomen') for s in v.source_meshes})
    result.append(_live_torso_guide(rig, torso_sources))
    for v in hulls:
        if v.name in ('thorax','abdomen'): continue
        if v.name == 'neck':
            # Collar and neck geometry use different bones in the saved rig.
            result.append(_live_torso_guide(rig, v.source_meshes, label='neck'))
            continue
        name = GUIDE_PREFIX+v.name
        obj = bpy.data.objects.get(name)
        if obj is None:
            mesh = bpy.data.meshes.new(name)
            obj = bpy.data.objects.new(name, mesh)
            bpy.context.scene.collection.objects.link(obj)
        else:
            obj.data.clear_geometry()
        if v.category == 'body':
            parent = rig
            # Bone parenting uses the bone tail as origin.
            basis = rig.matrix_world @ rig.pose.bones[v.bone].matrix @ Matrix.Translation((0, rig.data.bones[v.bone].length, 0))
            obj.parent = rig; obj.parent_type = 'BONE'; obj.parent_bone = v.bone
        else:
            parent = bpy.data.objects['weapon_root']
            basis = parent.matrix_world.copy()
            obj.parent = parent; obj.parent_type = 'OBJECT'; obj.parent_bone = ''
        inv = basis.inverted()
        obj.data.from_pydata([tuple(inv @ V(tuple(p))) for p in v.vertices], v.edges, [])
        obj.data.update(); obj.matrix_parent_inverse = Matrix.Identity(4); obj.matrix_basis = Matrix.Identity(4)
        obj.hide_render = True; obj.hide_set(False); obj.display_type = 'WIRE'; obj.show_in_front = True
        obj.color = (1., .13, .04, 1.) if v.category == 'weapon' else (.03, .85, 1., 1.)
        obj['authoring_only'] = True
        obj['source_meshes'] = list(v.source_meshes)
        obj['clearance_shape'] = 'Conservative convex envelope; inspect recalculates evaluated mesh'
        result.append(obj)
    return result
