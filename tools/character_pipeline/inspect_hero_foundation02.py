import bpy,json,hashlib
from pathlib import Path
root=Path.cwd();out=root/'test-results/hero-foundation02';out.mkdir(parents=True,exist_ok=True)
report={}
for key,path in [('npc','art/characters/npc-modular01/narulem_npc_modular01.blend'),('hero01','art/characters/foundation01/narulem_foundation01.blend'),('heroMotion','art/characters/motion-v4/narulem_motion_v4.blend')]:
 p=root/path
 if not p.exists():report[key]={'missing':path};continue
 bpy.ops.wm.open_mainfile(filepath=str(p))
 rigs=[o for o in bpy.data.objects if o.type=='ARMATURE']
 report[key]={'source':path,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'rigs':[{'name':o.name,'bones':[{'name':b.name,'parent':b.parent.name if b.parent else None,'head':list(b.head_local),'tail':list(b.tail_local)} for b in o.data.bones]} for o in rigs],'meshes':[{'name':o.name,'vertices':len(o.data.vertices),'polygons':len(o.data.polygons),'module':o.get('module'),'shapeKeys':[k.name for k in o.data.shape_keys.key_blocks] if o.data.shape_keys else []} for o in bpy.data.objects if o.type=='MESH'],'actions':[a.name for a in bpy.data.actions]}
(out/'source-inspection.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print(json.dumps({k:{'source':v.get('source'),'bones':len(v.get('rigs',[{'bones':[]}])[0]['bones']),'meshes':len(v.get('meshes',[])),'body':[x for x in v.get('meshes',[]) if x['name'].startswith('Body')],'actions':v.get('actions')} for k,v in report.items()}),flush=True)
