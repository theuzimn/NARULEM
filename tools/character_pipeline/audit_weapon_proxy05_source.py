"""Read-only structural audit of the greatsword Proxy 05 against Git Proxy 04.

Run in Blender after baking, with --python-exit-code 1. This checks source
preservation, not collision freedom or aesthetic approval. The baseline Git
blob and report are written only under the ignored Proxy 05 evidence folder.
No constructors, source writes, action rebakes or gameplay operations run here.
"""
import argparse
import hashlib
import json
import subprocess
import sys
from pathlib import Path

import bpy
sys.path.insert(0,str(Path(__file__).parent))

ROOT = Path(__file__).resolve().parents[2]
TEMP = ROOT / 'test-results/weapon-proxy05'
BASELINE = 'b3e97391935a96c177b083e7f8546877c8018ced'
GREAT = 'art/weapons/proxy01/greatsword.blend'
GUIDE_PREFIX = 'CLEARANCE04 | '
RIG = 'NARULEM | Traveler ART01'


def sha(data):
    return hashlib.sha256(data).hexdigest()


def digest(value):
    return sha(json.dumps(value, sort_keys=True, separators=(',', ':')).encode())


def value(v):
    if isinstance(v, (str, bool, int, float)) or v is None:
        return v
    if isinstance(v, bpy.types.ID):
        return {'idType': type(v).__name__, 'name': v.name}
    try:
        return [value(item) for item in v]
    except TypeError:
        return str(v)


def fields(owner, names):
    return {name: value(getattr(owner, name)) for name in names if hasattr(owner, name)}


def node_tree(tree):
    if tree is None:
        return None
    nodes = {}
    for node in tree.nodes:
        entry = fields(node, ['bl_idname', 'mute', 'operation', 'blend_type', 'clamp',
                             'use_clamp', 'vector_type', 'convert_from', 'convert_to',
                             'distribution', 'subsurface_method', 'interpolation',
                             'projection', 'extension', 'image', 'node_tree'])
        for direction in ('inputs', 'outputs'):
            entry[direction] = [fields(socket, ['identifier', 'bl_idname', 'default_value'])
                                for socket in getattr(node, direction)]
        if hasattr(node, 'color_ramp'):
            ramp = node.color_ramp
            entry['colorRamp'] = fields(ramp, ['interpolation', 'color_mode', 'hue_interpolation'])
            entry['colorRamp']['elements'] = [fields(e, ['position', 'color']) for e in ramp.elements]
        nodes[node.name] = entry
    links = sorted((link.from_node.name, link.from_socket.identifier,
                    link.to_node.name, link.to_socket.identifier) for link in tree.links)
    return {'nodes': nodes, 'links': links}


def snapshot(path):
    bpy.ops.wm.open_mainfile(filepath=str(path))
    bpy.context.view_layer.update()
    scene = bpy.context.scene
    rig = bpy.data.objects[RIG]
    meshes = {}
    guides = []
    for obj in bpy.data.objects:
        if obj.name.startswith(GUIDE_PREFIX):
            guides.append({'name': obj.name, 'type': obj.type, 'hiddenInRender': obj.hide_render,
                           'authoringOnly': bool(obj.get('authoring_only')),
                           'parent': obj.parent.name if obj.parent else None})
            continue
        if obj.type != 'MESH':
            continue
        mesh = obj.data
        content = {'vertices': [list(v.co) for v in mesh.vertices],
                   'edges': [list(e.vertices) for e in mesh.edges],
                   'polygons': [(list(p.vertices), p.material_index, p.use_smooth) for p in mesh.polygons],
                   'uv': {layer.name: [list(item.uv) for item in layer.data] for layer in mesh.uv_layers},
                   'weights': [[(obj.vertex_groups[g.group].name, g.weight) for g in v.groups]
                               for v in mesh.vertices],
                   'vertexGroups': [g.name for g in obj.vertex_groups],
                   'materials': [m.name if m else None for m in mesh.materials],
                   'matrixBasis': value(obj.matrix_basis), 'parent': obj.parent.name if obj.parent else None,
                   'parentType': obj.parent_type, 'parentBone': obj.parent_bone,
                   'modifiers': [fields(m, ['name', 'type', 'show_render', 'show_viewport', 'object',
                                            'use_vertex_groups', 'use_bone_envelopes', 'use_deform_preserve_volume'])
                                 for m in obj.modifiers]}
        meshes[obj.name] = {'sha256': digest(content), 'vertices': len(mesh.vertices),
                            'polygons': len(mesh.polygons), 'components': {
                                name: digest(item) for name, item in content.items()}}
    bones = {bone.name: {'head': value(bone.head_local), 'tail': value(bone.tail_local),
                         'restMatrix': value(bone.matrix_local),
                         'parent': bone.parent.name if bone.parent else None,
                         'connected': bone.use_connect, 'deform': bone.use_deform}
             for bone in rig.data.bones}
    materials = {mat.name: {'properties': fields(mat, ['diffuse_color', 'metallic', 'roughness',
                    'specular_intensity', 'use_nodes', 'use_backface_culling', 'surface_render_method']),
                    'nodes': node_tree(mat.node_tree)} for mat in bpy.data.materials}
    camera = scene.camera
    camera_data = {'name': camera.name, 'basis': value(camera.matrix_basis),
                   'worldMatrix': value(camera.matrix_world), 'projection': fields(camera.data,
                   ['type', 'ortho_scale', 'lens', 'shift_x', 'shift_y', 'clip_start', 'clip_end',
                    'sensor_width', 'sensor_height', 'sensor_fit'])}
    presentation = {'render': fields(scene.render, ['engine', 'resolution_x', 'resolution_y',
                         'resolution_percentage', 'film_transparent']),
                    'image': fields(scene.render.image_settings, ['file_format', 'color_mode', 'color_depth']),
                    'view': fields(scene.view_settings, ['view_transform', 'look', 'exposure', 'gamma']),
                    'cycles': fields(scene.cycles, ['samples', 'use_denoising']),
                    'world': None if scene.world is None else {'color': value(scene.world.color),
                                'nodes': node_tree(scene.world.node_tree)}}
    import weapon_proxy03 as prior
    preserved_actions={}
    for kind in ('stance_idle','defend_parry_test'):
        act=bpy.data.actions['PROXY_greatsword_'+kind]
        preserved_actions[kind]=digest([(c.data_path,c.array_index,[(list(k.co),k.interpolation) for k in c.keyframe_points]) for c in prior.previous.curves(act)])
    hand_travel = {}
    import weapon_proxy05 as recipe
    for kind in ('attack_01', 'attack_02', 'attack_03'):
        action = bpy.data.actions['PROXY_greatsword_' + kind]
        rig.animation_data.action = action
        points = []
        route = []
        for sample in range(401):
            phase=sample/400
            if str(scene.get('weapon_proxy_revision','')).startswith('05'):
                low,high=0.,1.
                for _ in range(28):
                    mid=(low+high)/2
                    if recipe.motion_phase(kind,mid)<phase:low=mid
                    else:high=mid
                phase=(low+high)/2
            frame=1+(int(action['frames'])-1)*phase
            scene.frame_set(int(frame),subframe=frame%1)
            route.append(list(bpy.data.objects['grip_primary'].matrix_world.translation))
            points.append(bpy.data.objects['grip_primary'].matrix_world.translation
                          - rig.pose.bones['spine_upper'].tail)
        hand_travel[kind] = {'worldRoute':route,'excursionM': max((a-b).length for a in points for b in points),
                            'pathLengthM': sum((a-b).length for a,b in zip(points,points[1:]))}
    return {'revision': scene.get('weapon_proxy_revision', ''), 'meshes': meshes,
            'restBones': bones, 'inheritScale': {b.name: b.inherit_scale for b in rig.data.bones},
            'materials': materials, 'camera': camera_data, 'presentation': presentation,
            'preservedActions':preserved_actions, 'handTravel': hand_travel, 'guides': guides, 'actions': sorted(a.name for a in bpy.data.actions
                                               if a.name.startswith('PROXY_greatsword_'))}


def git(*args):
    return subprocess.run(['git', *args], cwd=ROOT, check=True, capture_output=True).stdout


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--after', type=Path, default=ROOT / GREAT)
    parser.add_argument('--baseline', default=BASELINE)
    parser.add_argument('--output', type=Path, default=TEMP / 'source-preservation-audit.json')
    args = parser.parse_args(sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else [])
    candidate = args.after.resolve()
    if not candidate.is_file():
        raise FileNotFoundError(candidate)
    TEMP.mkdir(parents=True, exist_ok=True)
    baseline_bytes = git('show', args.baseline + ':' + GREAT)
    baseline_file = TEMP / 'source-audit-baseline04.blend'
    baseline_file.write_bytes(baseline_bytes)
    candidate_bytes = candidate.read_bytes()
    report = {'routeDeviationToleranceM':.003, 'routeTolerancePurpose':'Comparison of two independently sampled actions; not collision tolerance. 3 mm is under 0.2 projected pixel.', 'structuralAuditOnly': True, 'collisionAuditRequiredSeparately': True,
              'baselineCommit': args.baseline, 'baselineSourceSha256': sha(baseline_bytes),
              'candidate': str(candidate), 'candidateSourceSha256': sha(candidate_bytes),
              'allowedChanges': ['three greatsword attack actions; stance/defense preserved'],
              'otherWeaponSources': [], 'errors': []}
    paths = git('ls-tree', '-r', '--name-only', args.baseline, 'art/weapons/proxy01').decode().splitlines()
    other_paths = [p for p in paths if p.endswith('.blend') and p != GREAT]
    if len(other_paths) != 8:
        report['errors'].append('Expected exactly eight other weapon sources in baseline')
    for name in other_paths:
        before_bytes = git('show', args.baseline + ':' + name)
        after_bytes = (ROOT / name).read_bytes()
        equal = before_bytes == after_bytes
        report['otherWeaponSources'].append({'path': name, 'byteIdentical': equal,
                 'baselineSha256': sha(before_bytes), 'currentSha256': sha(after_bytes)})
        if not equal:
            report['errors'].append('Other weapon changed: ' + name)
    before = snapshot(baseline_file)
    after = snapshot(candidate)
    if not str(after['revision']).startswith('05'):
        report['errors'].append('Candidate is not labeled revision 05')
    report['checks'] = {}
    for section in ('meshes', 'restBones', 'materials', 'camera', 'presentation', 'actions', 'preservedActions'):
        same = before[section] == after[section]
        row = {'equal': same, 'beforeSha256': digest(before[section]), 'afterSha256': digest(after[section])}
        if isinstance(before[section], dict):
            row['changedEntries'] = [name for name in sorted(set(before[section]) | set(after[section]))
                                     if before[section].get(name) != after[section].get(name)]
        report['checks'][section] = row
        if not same:
            report['errors'].append('Preservation mismatch: ' + section)
    report['meshDifferences'] = {name: {'before': before['meshes'].get(name), 'after': after['meshes'].get(name)}
                                for name in report['checks']['meshes']['changedEntries']}
    report['inheritScale'] = after['inheritScale']
    report['handTravel'] = {'before': before['handTravel'], 'after': after['handTravel'],
                           'method': 'Maximum 3D primary grip excursion relative to chest, 401 uniform phase samples per clip'}
    for clip, measured in before['handTravel'].items():
        import math
        route_error=max(math.dist(a,b) for a,b in zip(measured['worldRoute'],after['handTravel'][clip]['worldRoute']))
        report.setdefault('routeDeviationM',{})[clip]=route_error
        if route_error > .003:
            report['errors'].append('World hand route deviated over 3 mm: '+clip)
        if after['handTravel'][clip]['excursionM'] < measured['excursionM'] - .002:
            report['errors'].append('3D hand travel reduced: ' + clip)
    if not all(mode == 'NONE' for mode in after['inheritScale'].values()):
        report['errors'].append('Expected explicit NONE scale inheritance on every bone')
    report['guides'] = after['guides']
    if len(after['guides']) != 20 or not all(g['hiddenInRender'] and g['authoringOnly'] and g['parent'] for g in after['guides']):
        report['errors'].append('Expected exactly 20 parented authoring guides hidden in render')
    report['sourceUnchangedByAudit'] = candidate.read_bytes() == candidate_bytes
    if not report['sourceUnchangedByAudit']:
        report['errors'].append('Candidate bytes changed during audit')
    report['pass'] = not report['errors']
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(report, indent=2), encoding='utf-8')
    print('PROXY05_SOURCE_AUDIT', json.dumps({'pass': report['pass'], 'errors': report['errors'],
          'otherSources': len(report['otherWeaponSources']), 'guides': len(after['guides']),
          'output': str(args.output)}), flush=True)
    assert report['pass'], 'Source preservation audit failed; see JSON report'


if __name__ == '__main__':
    main()
