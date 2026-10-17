"""Verify the authorized original on GitHub/LFS without another local MP4 copy.

Uses the existing Git HTTPS credential helper only in memory. Never writes or
prints credentials, signed download URLs or response authorization headers.
"""
import base64
import hashlib
import json
import subprocess
from pathlib import Path
from urllib.request import Request,urlopen

ROOT=Path(__file__).resolve().parents[2]
REPO='theuzimn/NARULEM'
PATH='docs/references/motion/full_body_action_shot_2026-10-16.mp4'
OID='c3edea8817ca552c440a514dd6c3485b0816341ec53b85bde1be2bfa31779d41'
SIZE=126904855

def git(*args):return subprocess.check_output(['git',*args],cwd=ROOT,text=True).strip()

def main():
    reply=subprocess.run(['git','credential','fill'],cwd=ROOT,input='protocol=https\nhost=github.com\n\n',text=True,capture_output=True,check=True).stdout
    credential=dict(line.split('=',1) for line in reply.splitlines() if '=' in line)
    token=credential['password']
    def github(suffix):
        req=Request('https://api.github.com/repos/'+REPO+suffix,headers={'Authorization':'Bearer '+token,'Accept':'application/vnd.github+json','User-Agent':'Narulem-reference-integrity'})
        with urlopen(req,timeout=60) as response:return json.load(response)
    commit=github('/git/ref/heads/main')['object']['sha']
    if commit!=git('rev-parse','HEAD'):raise RuntimeError('Remote main moved; synchronize before verifying')
    blob=git('rev-parse',commit+':'+PATH)
    pointer=base64.b64decode(github('/git/blobs/'+blob)['content']).decode('utf8')
    if f'oid sha256:{OID}\n' not in pointer or f'size {SIZE}\n' not in pointer:raise RuntimeError('Remote pointer mismatch')
    auth=base64.b64encode((credential['username']+':'+token).encode()).decode()
    payload=json.dumps({'operation':'download','transfers':['basic'],'objects':[{'oid':OID,'size':SIZE}]}).encode()
    req=Request('https://github.com/'+REPO+'.git/info/lfs/objects/batch',data=payload,headers={'Authorization':'Basic '+auth,'Accept':'application/vnd.git-lfs+json','Content-Type':'application/vnd.git-lfs+json'})
    with urlopen(req,timeout=60) as response:obj=json.load(response)['objects'][0]
    if obj.get('oid')!=OID or 'error' in obj:raise RuntimeError('Remote LFS object unavailable')
    action=obj['actions']['download']
    if not action['href'].startswith('https://'):raise RuntimeError('Expected HTTPS download')
    digest=hashlib.sha256();count=0
    with urlopen(Request(action['href'],headers=action.get('header',{})),timeout=120) as response:
        while chunk:=response.read(1024*1024):digest.update(chunk);count+=len(chunk)
    if count!=SIZE or digest.hexdigest()!=OID:raise RuntimeError('Downloaded LFS object integrity mismatch')
    record={'status':'PASS','repository':REPO,'branch':'main','verifiedCommit':commit,'path':PATH,'remotePointerBlob':blob,'remoteLfsSha256':digest.hexdigest(),'remoteBytesRead':count,'method':'GitHub API remote ref/blob plus complete HTTPS LFS object streamed into SHA256; no extra local video copy','source':'User supplied original, unmodified; no proxy encode'}
    dest=ROOT/'docs/references/motion/full_body_action_shot_2026-10-16.verification.json'
    dest.write_text(json.dumps(record,indent=2)+'\n',encoding='utf8');print(json.dumps(record))

if __name__=='__main__':
    try:main()
    except Exception as exc:
        # HTTP exception text may include a signed URL. Print only the type.
        print('REFERENCE_VERIFICATION_FAILED',type(exc).__name__);raise SystemExit(1)
