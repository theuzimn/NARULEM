"""Read-only audit of the saved Motion V2 artist source, run inside Blender.

blender --background art/characters/motion-v2/narulem_motion_v2.blend \
    --python tools/character_pipeline/validate_motion_v2.py

Reopens/evaluates real source data; does not import the constructor or save .blend.
This verifies technical integrity and measurements, not aesthetic approval.
"""
import argparse
import hashlib
import json
import math
import statistics
import sys
from datetime import datetime, timezone
from pathlib import Path

import bpy
from bpy_extras.object_utils import world_to_camera_view


ROOT = Path(__file__).resolve().parents[2]
parser = argparse.ArgumentParser()
parser.add_argument('--out', default='test-results/art-motion-v2/blender-validation.json')
parser.add_argument('--source', default='art/characters/motion-v2/narulem_motion_v2.blend')
args = parser.parse_args(sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else [])
SOURCE = ROOT / args.source
MANIFEST = SOURCE.parent / 'manifest-source.json'
FOUNDATION = ROOT / 'art/characters/foundation01/narulem_foundation01.blend'
EXPECTED_FOUNDATION_SHA256 = 'c5df723e47eabac88eff11035ed62d33b684b52f1531d1781fe4346338f682b9'
OUT = ROOT / args.out
errors = []
warnings = []


def require(condition, message):
    if not condition:
        errors.append(message)


def sha256(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def finite(values):
    return all(math.isfinite(float(value)) for value in values)


def scalar_stats(values):
    return {'min': min(values), 'max': max(values), 'mean': statistics.fmean(values),
            'range': max(values) - min(values)} if values else None


def curves(action):
    """Support Blender's layered/slotted actions and earlier direct fcurves."""
    result = []
    for layer in getattr(action, 'layers', []):
        for strip in layer.strips:
            for bag in getattr(strip, 'channelbags', []):
                result.extend(bag.fcurves)
    if not result:
        result.extend(getattr(action, 'fcurves', []))
    return result


def joint_positions(rig):
    b = rig.pose.bones
    points = {'pelvis': b['spine_lower'].head, 'lumbar': b['spine_lower'].tail,
              'chest': b['spine_upper'].tail, 'neck': b['head'].head,
              'head': b['head'].head.lerp(b['head'].tail, .2 / .34)}
    for side in ('L', 'R'):
        points.update({f'shoulder{side}': b[f'upper_arm.{side}'].head,
                       f'elbow{side}': b[f'upper_arm.{side}'].tail,
                       f'hand{side}': b[f'forearm.{side}'].tail,
                       f'hip{side}': b[f'thigh.{side}'].head,
                       f'knee{side}': b[f'thigh.{side}'].tail,
                       f'foot{side}': b[f'shin.{side}'].tail,
                       f'scarf{side}': b[f'scarf_b.{side}'].tail})
    return {name: rig.matrix_world @ point for name, point in points.items()}


def mesh_snapshot(meshes):
    depsgraph = bpy.context.evaluated_depsgraph_get()
    result = {}
    for ob in meshes:
        evaluated = ob.evaluated_get(depsgraph)
        mesh = evaluated.to_mesh()
        result[ob.name] = [evaluated.matrix_world @ vertex.co for vertex in mesh.vertices]
        evaluated.to_mesh_clear()
    return result


def bone_snapshot(rig):
    return {bone.name: (bone.head.copy(), bone.tail.copy(), bone.matrix.copy())
            for bone in rig.pose.bones}


def project(scene, points, width, height):
    result = {}
    for name, point in points.items():
        uv = world_to_camera_view(scene, scene.camera, point)
        result[name] = [uv.x * width, (1 - uv.y) * height]
    return result


initial_sha = sha256(SOURCE)
foundation_sha = sha256(FOUNDATION)
manifest = json.loads(MANIFEST.read_text(encoding='utf-8-sig'))
require(Path(bpy.data.filepath).resolve() == SOURCE.resolve(), 'Blender must open the Motion V2 source supplied on its command line.')
require(foundation_sha == EXPECTED_FOUNDATION_SHA256, 'Original Foundation .blend differs from the recorded baseline.')
require(manifest.get('foundationSha256', '').lower() == foundation_sha, 'Manifest Foundation hash does not match the current baseline source.')
scene = bpy.context.scene
rigs = [ob for ob in scene.objects if ob.type == 'ARMATURE']
require(len(rigs) == 1, 'Expected exactly one character armature.')
if len(rigs) != 1:
    raise RuntimeError('; '.join(errors))
rig = rigs[0]
meshes = sorted((ob for ob in scene.objects if ob.type == 'MESH'), key=lambda ob: ob.name)
require(len(rig.data.bones) == 30, 'Motion V2 must contain the 30-bone extended rig.')
require(scene.camera is not None and scene.camera.data.type == 'ORTHO', 'Expected the fixed orthographic art camera.')
require([scene.render.resolution_x, scene.render.resolution_y] == [256, 320]
        and scene.render.resolution_percentage == 100, 'Source render resolution must be 256 x 320 at 100%.')
require(scene.render.film_transparent and scene.render.image_settings.color_mode == 'RGBA', 'Expected transparent RGBA export.')
require(scene.render.engine == 'CYCLES', 'Source render engine changed from Cycles.')
width, height = manifest['frameWidth'], manifest['frameHeight']
require([width, height] == [64, 80], 'Candidate pixel frame size must be 64 x 80.')
weights = {'vertices': 0, 'invalidValues': 0, 'unweightedVertices': 0,
           'nonUnitSums': 0, 'unknownBoneGroups': 0, 'invalidArmatureModifiers': 0,
           'maxSumError': 0.0, 'blendedVertices': 0}
mesh_inventory = []
for ob in meshes:
    modifiers = [modifier for modifier in ob.modifiers if modifier.type == 'ARMATURE']
    if len(modifiers) != 1 or modifiers[0].object != rig or not modifiers[0].show_viewport or not modifiers[0].show_render:
        weights['invalidArmatureModifiers'] += 1
    group_names = {group.index: group.name for group in ob.vertex_groups}
    unknown = [name for name in group_names.values() if name not in rig.data.bones]
    weights['unknownBoneGroups'] += len(unknown)
    for vertex in ob.data.vertices:
        require(finite(vertex.co), f'Non-finite source vertex in {ob.name}.')
        assignments = [group.weight for group in vertex.groups]
        weights['vertices'] += 1
        weights['invalidValues'] += sum(not math.isfinite(value) or value < 0 or value > 1 for value in assignments)
        weights['unweightedVertices'] += int(not any(value > 0 for value in assignments))
        total_error = abs(sum(assignments) - 1)
        weights['maxSumError'] = max(weights['maxSumError'], total_error)
        weights['nonUnitSums'] += int(total_error > 1e-6)
        weights['blendedVertices'] += int(sum(value > 0 for value in assignments) > 1)
    mesh_inventory.append({'name': ob.name, 'vertices': len(ob.data.vertices), 'polygons': len(ob.data.polygons),
                           'groups': list(group_names.values())})
for key in ('invalidValues', 'unweightedVertices', 'nonUnitSums', 'unknownBoneGroups', 'invalidArmatureModifiers'):
    require(weights[key] == 0, f'Invalid mesh weight/rig data: {key} = {weights[key]}.')
external_missing = [library.filepath for library in bpy.data.libraries
                    if not Path(bpy.path.abspath(library.filepath)).exists()]
require(not external_missing, 'Source has missing externally linked libraries.')
constraints = [{'bone': bone.name, 'name': constraint.name, 'type': constraint.type,
                'muted': constraint.mute, 'influence': constraint.influence,
                'valid': constraint.is_valid}
               for bone in rig.pose.bones for constraint in bone.constraints]
require(all(c['valid'] or c['muted'] or c['influence'] == 0 for c in constraints), 'Source contains an invalid active bone constraint.')
actions = {}
for name, clip in manifest['animations'].items():
    action = bpy.data.actions.get(name)
    require(action is not None, f'Manifest action {name} is absent from source.')
    if action is None:
        continue
    rig.animation_data.action = action
    frame_count = clip['frames']
    last_key = frame_count + int(clip['loop'])
    action_curves = curves(action)
    require(bool(action_curves), f'{name} contains no animation curves.')
    channels = {(curve.data_path, curve.array_index) for curve in action_curves}
    required_channels = {(f'pose.bones["{bone.name}"].{prop}', index)
                         for bone in rig.pose.bones for prop, size in [('location', 3), ('rotation_quaternion', 4), ('scale', 3)]
                         for index in range(size)}
    require(required_channels.issubset(channels), f'{name} is missing one or more bone transform channels.')
    expected_keys = set(range(1, last_key + 1))
    for curve in action_curves:
        keys = {round(point.co.x, 6) for point in curve.keyframe_points}
        require(expected_keys.issubset(keys), f'{name}: incomplete frame keys on {curve.data_path}[{curve.array_index}].')
        require(all(finite(point.co) for point in curve.keyframe_points), f'{name}: non-finite curve key.')
    require(action.get('fps') == clip['fps'] and action.get('frames') == frame_count,
            f'{name}: source action metadata differs from manifest frame rate/count.')
    require(bool(action.get('loop')) == bool(clip['loop']), f'{name}: source loop metadata differs from manifest.')
    require(len(clip.get('joints', [])) == frame_count, f'{name}: manifest joint-frame count mismatch.')
    bone_lengths = {key: [] for key in ('thigh.L', 'shin.L', 'thigh.R', 'shin.R')}
    subframe_lengths = {key: [] for key in bone_lengths}
    projection_errors = []
    worst_projection = None
    joint_frames = []
    rotation_frames = {key: [] for key in ('pelvis', 'spine_lower', 'spine_upper', 'chest', 'head')}
    subframe_rotation_frames = {key: [] for key in rotation_frames}
    keyed_local_quaternions = {bone.name: [] for bone in rig.pose.bones}
    min_interpolated_quaternion_norm = 1.0
    evaluated_bounds = []
    first_bones = first_meshes = None
    max_nonfinite = 0
    for frame in range(1, frame_count + 1):
        scene.frame_set(frame)
        bpy.context.view_layer.update()
        points = joint_positions(rig)
        actual = project(scene, points, width, height)
        joint_frames.append({key: list(value) for key, value in points.items()})
        for key in rotation_frames:
            rotation_frames[key].append(rig.pose.bones[key].matrix.to_quaternion().normalized())
        for bone in rig.pose.bones:
            keyed_local_quaternions[bone.name].append(bone.rotation_quaternion.copy().normalized())
        for key in bone_lengths:
            bone = rig.pose.bones[key]
            bone_lengths[key].append((bone.tail - bone.head).length)
        for key, value in actual.items():
            if frame <= len(clip.get('joints', [])):
                expected = clip['joints'][frame - 1].get(key)
                require(expected is not None, f'{name}: missing projected joint {key}, frame {frame}.')
                if expected is not None:
                    delta = math.dist(value, expected)
                    projection_errors.append(delta)
                    if worst_projection is None or delta > worst_projection['deltaPx']:
                        worst_projection = {'frame': frame, 'joint': key, 'actual': value,
                                            'manifest': expected, 'deltaPx': delta}
        snapshot = mesh_snapshot(meshes)
        all_vertices = [vertex for vertices in snapshot.values() for vertex in vertices]
        max_nonfinite += sum(not finite(vertex) for vertex in all_vertices)
        projected_vertices = project(scene, dict(enumerate(all_vertices)), width, height).values()
        evaluated_bounds.append([min(point[0] for point in projected_vertices), min(point[1] for point in projected_vertices),
                                 max(point[0] for point in projected_vertices), max(point[1] for point in projected_vertices)])
        if frame == 1:
            first_bones, first_meshes = bone_snapshot(rig), snapshot
    max_projection_error = max(projection_errors, default=float('inf'))
    require(max_projection_error < .001, f'{name}: real source joints differ from manifest by {max_projection_error:.6f} px.')
    require(max_nonfinite == 0, f'{name}: deformed mesh has non-finite coordinates.')
    for step in range(4, last_key * 4 + 1):
        frame, quarter = divmod(step, 4)
        scene.frame_set(frame, subframe=quarter / 4)
        for key in subframe_rotation_frames:
            subframe_rotation_frames[key].append(rig.pose.bones[key].matrix.to_quaternion().normalized())
        for bone in rig.pose.bones:
            q = bone.rotation_quaternion
            min_interpolated_quaternion_norm = min(min_interpolated_quaternion_norm, math.sqrt(q.dot(q)))
        for key in subframe_lengths:
            bone = rig.pose.bones[key]
            subframe_lengths[key].append((bone.tail - bone.head).length)
    lengths = {key: scalar_stats(values) for key, values in bone_lengths.items()}
    interpolated_lengths = {key: scalar_stats(values) for key, values in subframe_lengths.items()}
    for key, metrics in lengths.items():
        require(metrics['range'] < 1e-5, f'{name}: {key} length varies across keyed poses by {metrics["range"]}.')
    for key, metrics in interpolated_lengths.items():
        if metrics['range'] >= 1e-5:
            warnings.append(f'{name}: {key} interpolation length variation is {metrics["range"]:.8f} scene units.')
    seam = None
    if clip['loop']:
        scene.frame_set(last_key)
        bpy.context.view_layer.update()
        last_bones, last_meshes = bone_snapshot(rig), mesh_snapshot(meshes)
        max_endpoint = max((last_bones[key][index] - first_bones[key][index]).length
                           for key in first_bones for index in (0, 1))
        max_matrix = max(abs(last_bones[key][2][i][j] - first_bones[key][2][i][j])
                         for key in first_bones for i in range(4) for j in range(4))
        max_mesh = max((end - start).length for key in first_meshes
                      for start, end in zip(first_meshes[key], last_meshes[key]))
        seam = {'firstFrame': 1, 'closingFrame': last_key, 'maxBoneEndpointDelta': max_endpoint,
                'maxBoneMatrixComponentDelta': max_matrix, 'maxEvaluatedMeshVertexDelta': max_mesh}
        require(max_endpoint < 1e-5 and max_matrix < 1e-5 and max_mesh < 1e-5,
                f'{name}: loop closure differs in evaluated bones or meshes.')
    joint_ranges = {joint: {axis: scalar_stats([frame[joint][i] for frame in joint_frames])
                            for i, axis in enumerate(('x', 'y', 'z'))}
                    for joint in joint_frames[0]}
    rotation_steps = {}
    for key, quaternions in rotation_frames.items():
        pairs = list(zip(quaternions, quaternions[1:]))
        if clip['loop']:
            pairs.append((quaternions[-1], quaternions[0]))
        # abs(dot) compares physical orientation, ignoring equivalent q/-q signs.
        degrees = [math.degrees(2 * math.acos(min(1.0, abs(float(a.dot(b)))))) for a, b in pairs]
        rotation_steps[key] = {'successivePoseDegrees': degrees, 'maxDegrees': max(degrees, default=0)}
        if key == 'head' and max(degrees, default=0) > 90:
            warnings.append(f'{name}: head orientation changes more than 90 degrees between sampled poses; inspect intended turn/roll. This is a measurement warning, not aesthetic rejection.')
    subframe_rotation_steps = {}
    for key, quaternions in subframe_rotation_frames.items():
        degrees = [math.degrees(2 * math.acos(min(1.0, abs(float(a.dot(b))))))
                   for a, b in zip(quaternions, quaternions[1:])]
        subframe_rotation_steps[key] = {'maxDegreesPerQuarterFrame': max(degrees, default=0)}
    negative_quaternion_pairs = []
    for bone, quaternions in keyed_local_quaternions.items():
        for index, (a, b) in enumerate(zip(quaternions, quaternions[1:])):
            if a.dot(b) < 0:
                negative_quaternion_pairs.append({'bone': bone, 'fromFrame': index + 1, 'toFrame': index + 2,
                                                   'dot': float(a.dot(b))})
    if negative_quaternion_pairs:
        warnings.append(f'{name}: {len(negative_quaternion_pairs)} adjacent local quaternion keys use opposite hemispheres; inspect interpolated motion.')
    render_files = [SOURCE.parent / 'frames' / name / f'{i:02}.png' for i in range(frame_count)]
    missing_renders = [str(path.relative_to(ROOT)).replace('\\', '/') for path in render_files if not path.is_file()]
    if missing_renders:
        warnings.append(f'{name}: {len(missing_renders)} candidate PNG renders are absent; source audit does not synthesize renders.')
    out_of_frame = [index + 1 for index, bounds in enumerate(evaluated_bounds)
                    if bounds[0] < 0 or bounds[1] < 0 or bounds[2] > width or bounds[3] > height]
    if out_of_frame:
        warnings.append(f'{name}: projected deformed vertices extend past the camera bounds in frames {out_of_frame}; inspect actual alpha before export approval.')
    actions[name] = {'frames': frame_count, 'fps': clip['fps'], 'loop': clip['loop'],
                     'status': clip.get('status'), 'sourceStatus': action.get('status'),
                     'curves': len(action_curves), 'keys': sum(len(curve.keyframe_points) for curve in action_curves),
                     'frameRange': list(action.frame_range), 'keyedLegLengths': lengths,
                     'quarterFrameLegLengths': interpolated_lengths, 'maxJointProjectionErrorPx': max_projection_error,
                     'worstProjectedJoint': worst_projection,
                     'comparedJointSamples': len(projection_errors), 'loopClosure': seam,
                     'boneOrientationSteps': rotation_steps,
                     'quarterFrameOrientationSteps': subframe_rotation_steps,
                     'negativeQuaternionKeyPairs': negative_quaternion_pairs,
                     'minInterpolatedLocalQuaternionNorm': min_interpolated_quaternion_norm,
                     'worldJointRanges': joint_ranges, 'evaluatedPixelBounds': evaluated_bounds,
                     'framesOutsideCamera': out_of_frame, 'renderFilesPresent': frame_count - len(missing_renders),
                     'missingRenderFiles': missing_renders}
    print('MOTION_V2_ACTION_CHECKED', name, flush=True)

source_unchanged = sha256(SOURCE) == initial_sha
foundation_unchanged = sha256(FOUNDATION) == foundation_sha
require(source_unchanged, 'Motion V2 .blend changed on disk during the audit.')
require(foundation_unchanged, 'Original Foundation .blend changed on disk during the audit.')
report = {'version': 'art-motion-v2-source-audit', 'checkedAtUtc': datetime.now(timezone.utc).isoformat(),
          'status': 'PASS' if not errors else 'FAIL', 'artisticApproval': 'not_assessed',
          'blender': bpy.app.version_string, 'source': str(SOURCE.relative_to(ROOT)).replace('\\', '/'),
          'sourceSha256': initial_sha, 'foundationSha256': foundation_sha, 'sourceUnchangedByAudit': source_unchanged,
          'foundationUnchangedByAudit': foundation_unchanged,
          'scope': 'Saved source reopened by Blender; rig, weights, keyed/interpolated leg lengths, real projected joints, evaluated meshes and loop closure. No source save or render command.',
          'rig': {'name': rig.name, 'bones': len(rig.data.bones), 'meshObjects': len(meshes),
                  'boneNames': [bone.name for bone in rig.data.bones], 'weights': weights,
                  'constraints': constraints, 'meshInventory': mesh_inventory},
          'camera': {'type': scene.camera.data.type, 'orthoScale': scene.camera.data.ortho_scale,
                     'location': list(scene.camera.location), 'resolution': [scene.render.resolution_x, scene.render.resolution_y]},
          'allSourceActions': [action.name for action in bpy.data.actions], 'actions': actions,
          'errors': errors, 'warnings': warnings}
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding='utf-8')
print('MOTION_V2_VALIDATION', json.dumps({'status': report['status'], 'actions': len(actions),
      'errors': errors, 'warnings': warnings, 'output': str(OUT)}, ensure_ascii=False), flush=True)
if errors:
    raise RuntimeError('Motion V2 source audit failed; inspect blender-validation.json.')
