"""One-time source extraction used to author the independent v3 recipe.
Copies the established rig solver as readable Python, not runtime eval.
"""
from pathlib import Path
ROOT=Path(__file__).resolve().parent
source=(ROOT/'motion_v2.py').read_text(encoding='utf-8')
parts=[source[source.index('def mix('):source.index('def foot_run(')],
       source[source.index('def base_pose('):source.index('def run_pose(')],
       source[source.index('def knee('):source.index('# First production priority:')]]
header='''"""Shared geometry used by the independently versioned heroic run recipe.
Only binds an existing rig; no scene creation, source save, or runtime gameplay.
"""
import copy
import math
import bpy
from mathutils import Matrix, Quaternion, Vector
V=Vector
PI=math.pi
rad=math.radians

def bind(source_rig):
    global rig,rest,order
    rig=source_rig
    rest={b.name:(b.head_local.copy(),b.tail_local.copy()) for b in rig.data.bones}
    order=sorted(rig.pose.bones,key=lambda b:len(b.parent_recursive))

'''
body='\n'.join(parts).replace("order=sorted(rig.pose.bones,key=lambda b:len(b.parent_recursive))",'')
(ROOT/'motion_rig.py').write_text(header+body,encoding='utf-8')
print('motion_rig.py created as editable source')
