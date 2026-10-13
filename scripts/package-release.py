"""Create a checked source/build/QA release without local saves or dependencies."""
from pathlib import Path
import hashlib
import json
import os
import re
import zipfile
from datetime import datetime, timezone

root=Path(__file__).resolve().parents[1]
version=json.loads((root/'package.json').read_text(encoding='utf-8-sig'))['version']
assert re.fullmatch(r'\d+\.\d+\.\d+',version), 'Unexpected package version'
short='.'.join(version.split('.')[:2])
archive=root.parent/f'narulem-beta-{short}.zip'
temporary=archive.with_suffix('.zip.tmp')
skip_dirs={'node_modules','.git','__pycache__','.cache','work'}
def excluded(path):
 rel=path.relative_to(root)
 return (rel.parts[:2]==('server','data') or any(p in skip_dirs for p in rel.parts)
         or path.name.startswith('.env') or path.suffix in {'.log','.pyc','.sqlite','.db','.cpuprofile'}
         or path.name.endswith(('-wal','-shm')))
files=[]
for directory,dirs,names in os.walk(root):
 dirs[:]=[d for d in dirs if not excluded(Path(directory)/d)]
 files.extend(p for name in names if not excluded(p:=Path(directory)/name))
required=['AGENTS.md','README.md','RELATORIO-BETA-0.4.md','VALIDACAO.md','package-lock.json','dist/client/index.html','dist/server/server/src/index.js','test-results/beta4/index.html']
for name in required:assert root/name in files,f'Missing required release file: {name}'
try:
 with zipfile.ZipFile(temporary,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as out:
  for path in sorted(files):out.write(path,'narulem/'+path.relative_to(root).as_posix())
 with zipfile.ZipFile(temporary) as check:
  assert check.testzip() is None,'ZIP CRC failure'
  names=check.namelist()
  assert len(names)==len(files)==len(set(names))
  assert not any('/server/data/' in name or '/node_modules/' in name or name.endswith(('.sqlite','-wal','-shm')) for name in names)
 temporary.replace(archive)
except BaseException:
 if temporary.exists():temporary.unlink()
 raise
with archive.open('rb') as stream: digest=hashlib.file_digest(stream,'sha256').hexdigest()
metadata={'version':version,'createdAt':datetime.now(timezone.utc).isoformat(),'archive':archive.name,'bytes':archive.stat().st_size,'fileCount':len(files),'sha256':digest,'crcVerified':True,'exclusions':['node_modules','server/data and SQLite/WAL/SHM','.env files','logs','temporary work/cache/profiles'],'requiredFilesVerified':required}
manifest=archive.with_name(archive.stem+'-package.json')
manifest.write_text(json.dumps(metadata,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
print(json.dumps(metadata,ensure_ascii=False,indent=2))
