"""Offline Blender 4.x foundation. Not executed in this environment (Blender absent).
blender --background --python tools/character_pipeline/build_character.py -- --out work/blender
Produces an editable original block model, armature, 51 actions, orthographic camera and
optional albedo/camera-space normal PNGs. Runtime continues using reviewed 2.5D assets.
"""
from pathlib import Path
import argparse
import json
import sys
import bpy
from mathutils import Vector, Matrix

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
parser = argparse.ArgumentParser()
parser.add_argument('--out', default='work/blender')
parser.add_argument('--render', action='store_true')
parser.add_argument('--animation', default='all')
options = parser.parse_args(args)
root = Path(__file__).resolve().parents[2]
output = (root / options.out).resolve()
output.mkdir(parents=True, exist_ok=True)
poses = json.loads((root / 'test-results/beta4/rig-poses.json').read_text(encoding='utf-8'))
manifest = json.loads((root / 'client/public/assets/manifest.json').read_text(encoding='utf-8'))
# Factory scene only; never opens or modifies an artist's current .blend.
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'BLENDER_EEVEE_NEXT'
scene.render.resolution_x, scene.render.resolution_y = 256, 320
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.film_transparent = True
scene.render.fps = 24
scene.view_settings.view_transform = 'Standard'


def point(p, depth=0):
    return Vector(((p[0] - 32) / 40, depth, (80 - p[1]) / 40))


def endpoints(pose):
    result = {'root': (Vector((0, 0, 0)), Vector((0, 0, .12))),
              'spine': (point(pose['pelvis']), point(pose['body'])),
              'head': (point([pose['head'][0], pose['head'][1]+11]), point([pose['head'][0], pose['head'][1]-8]))}
    for side, depth in [('L', .07), ('R', -.07)]:
        result[f'upper_arm.{side}'] = (point(pose['shoulder'+side], depth), point(pose['arm'+side], depth))
        result[f'forearm.{side}'] = (point(pose['arm'+side], depth), point(pose['hand'+side], depth))
        hip = [pose['pelvis'][0] + (-5 if side == 'L' else 5), pose['pelvis'][1]]
        result[f'thigh.{side}'] = (point(hip, depth), point(pose['knee'+side], depth))
        result[f'shin.{side}'] = (point(pose['knee'+side], depth), point(pose['foot'+side], depth))
    return result


rest = endpoints(poses['idle'][0])
armature = bpy.data.armatures.new('Narulem_Anatomy')
rig = bpy.data.objects.new('Narulem_Traveler_Rig', armature)
scene.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
rig.select_set(True)
bpy.ops.object.mode_set(mode='EDIT')
for name, (head, tail) in rest.items():
    bone = armature.edit_bones.new(name)
    bone.head, bone.tail = head, tail
for bone in armature.edit_bones:
    if bone.name != 'root':
        bone.parent = armature.edit_bones['root']
bpy.ops.object.mode_set(mode='OBJECT')
rig.show_in_front = True


def material(name, color):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = (*color, 1)
    bsdf.inputs['Roughness'].default_value = 1
    return mat


palette = {'cloth': material('Teal travel coat', (.14, .37, .40)),
           'skin': material('Warm skin', (.72, .44, .28)),
           'hair': material('Brown hair', (.18, .12, .09)),
           'pants': material('Slate trousers', (.16, .23, .27)),
           'leather': material('Field leather', (.38, .23, .13)),
           'scarf': material('Sand scarf', (.70, .59, .35))}
parts = []


def block(name, location, dimensions, bone_name, mat, rotation=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = dimensions
    if rotation:
        obj.rotation_mode = 'QUATERNION'
        obj.rotation_quaternion = rotation
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(mat)
    # Rigid weights on low-poly articulated segments; a production artist may replace
    # this block mesh without changing bone names, actions, camera or export dimensions.
    group = obj.vertex_groups.new(name=bone_name)
    group.add(list(range(len(obj.data.vertices))), 1.0, 'REPLACE')
    mod = obj.modifiers.new('Narulem armature', 'ARMATURE')
    mod.object = rig
    parts.append(obj)
    return obj


for name, (head, tail) in rest.items():
    if name in ('root', 'head'):
        continue
    width = .34 if name == 'spine' else .14 if 'arm' in name else .18
    mat = palette['cloth'] if name == 'spine' or 'arm' in name else palette['pants']
    block(name+' mesh', (head+tail)/2, (width, .21, (tail-head).length), name, mat, (tail-head).to_track_quat('Z', 'Y'))
h = point(poses['idle'][0]['head'])
block('Face', h, (.34, .27, .36), 'head', palette['skin'])
block('Hair crown', h+Vector((-.02, .01, .15)), (.37, .3, .17), 'head', palette['hair'])
block('Nose', h+Vector((.15, -.12, -.02)), (.10, .08, .08), 'head', palette['skin'])
block('Scarf', point(poses['idle'][0]['body'])+Vector((0, -.03, .02)), (.45, .26, .10), 'spine', palette['scarf'])
for side in ('L', 'R'):
    foot = point(poses['idle'][0]['foot'+side], .07 if side == 'L' else -.07)
    block('Boot.'+side, foot+Vector((.03, -.01, .045)), (.27, .25, .13), 'shin.'+side, palette['leather'])
    hand = point(poses['idle'][0]['hand'+side], .07 if side == 'L' else -.07)
    block('Glove.'+side, hand, (.16, .16, .15), 'forearm.'+side, palette['leather'])

# One reusable orthographic view: 64 x 80 output, 4x source, no perspective jitter.
bpy.ops.object.camera_add(location=(0, -6, 1))
camera = bpy.context.object
camera.name = 'Narulem_Ortho_64x80'
camera.rotation_euler = (Vector((0, 0, 1))-camera.location).to_track_quat('-Z', 'Y').to_euler()
camera.data.type = 'ORTHO'
camera.data.ortho_scale = 2
scene.camera = camera
bpy.ops.object.light_add(type='AREA', location=(-3, -4, 6))
light = bpy.context.object
light.data.energy, light.data.size = 500, 4
light.rotation_euler = (Vector((0, 0, 1))-light.location).to_track_quat('-Z', 'Y').to_euler()
rig.animation_data_create()
for name, sequence in poses.items():
    action = bpy.data.actions.new('Narulem_'+name)
    action.use_fake_user = True
    rig.animation_data.action = action
    frames = manifest['player']['animations'][name]['frames']
    for index, pose in enumerate(sequence[:frames], 1):
        scene.frame_set(index)
        for bone_name, (head, tail) in endpoints(pose).items():
            bone = rig.pose.bones[bone_name]
            bone.rotation_mode = 'QUATERNION'
            direction = tail-head
            rotation = direction.to_track_quat('Y', 'Z').to_matrix().to_4x4()
            stretch = direction.length / max(.001, (rest[bone_name][1]-rest[bone_name][0]).length)
            bone.matrix = Matrix.Translation(head) @ rotation @ Matrix.Diagonal((1, stretch, 1, 1))
            for prop in ('location', 'rotation_quaternion', 'scale'):
                bone.keyframe_insert(data_path=prop, frame=index, group=bone_name)
        bpy.context.view_layer.update()
    action['authoring_fps'] = manifest['player']['animations'][name]['fps']
    action['loop'] = manifest['player']['animations'][name]['loop']
rig.animation_data.action = bpy.data.actions['Narulem_idle']
scene.frame_set(1)
scene['pipeline_status'] = 'Prepared foundation. Render review required before runtime integration.'
bpy.ops.wm.save_as_mainfile(filepath=str(output / 'narulem_traveler_source.blend'))

if options.render:
    # Camera-space normals encoded as RGB through emission, with the same transparent silhouette.
    normal = bpy.data.materials.new('Camera-space normals')
    normal.use_nodes = True
    nodes, links = normal.node_tree.nodes, normal.node_tree.links
    nodes.clear()
    geometry = nodes.new('ShaderNodeNewGeometry')
    transform = nodes.new('ShaderNodeVectorTransform')
    transform.vector_type, transform.convert_from, transform.convert_to = 'NORMAL', 'WORLD', 'CAMERA'
    scale = nodes.new('ShaderNodeVectorMath'); scale.operation = 'SCALE'; scale.inputs[3].default_value = .5
    bias = nodes.new('ShaderNodeVectorMath'); bias.operation = 'ADD'; bias.inputs[1].default_value = (.5, .5, .5)
    emission = nodes.new('ShaderNodeEmission')
    terminal = nodes.new('ShaderNodeOutputMaterial')
    links.new(geometry.outputs['Normal'], transform.inputs[0]); links.new(transform.outputs[0], scale.inputs[0])
    links.new(scale.outputs[0], bias.inputs[0]); links.new(bias.outputs[0], emission.inputs[0]); links.new(emission.outputs[0], terminal.inputs[0])
    original = [(obj, obj.data.materials[0]) for obj in parts]
    for name, sequence in poses.items():
        if options.animation not in ('all', name):
            continue
        rig.animation_data.action = bpy.data.actions['Narulem_'+name]
        for index in range(1, manifest['player']['animations'][name]['frames']+1):
            scene.frame_set(index)
            for layer in ('albedo', 'normal'):
                destination = output / 'frames' / layer / name
                destination.mkdir(parents=True, exist_ok=True)
                for obj, mat in original:
                    obj.data.materials[0] = normal if layer == 'normal' else mat
                scene.view_settings.view_transform = 'Raw' if layer == 'normal' else 'Standard'
                scene.render.filepath = str(destination / f'{index-1:02d}.png')
                bpy.ops.render.render(write_still=True)
    for obj, mat in original:
        obj.data.materials[0] = mat
(output / 'pipeline-status.json').write_text(json.dumps({'blender': bpy.app.version_string, 'actions': len(poses), 'rendered': options.render, 'runtime_assets_replaced': False}, indent=2), encoding='utf-8')
