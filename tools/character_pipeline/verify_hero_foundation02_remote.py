"""Read the delivered main ref and critical blobs back from private GitHub.

Credentials remain in memory; no signed URLs, tokens or headers are logged.
The earlier MP4 verification separately streamed the full LFS object.
"""
import base64
import hashlib
import json
import subprocess
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[2]
REPO = 'theuzimn/NARULEM'
FILES = [
    'art/characters/hero-foundation02/narulem_hero_foundation02.blend',
    'art/characters/hero-foundation02/validation.json',
    'client/public/art-review/hero-foundation02/index.html',
    'client/public/art-review/hero-foundation02/manifest.json',
    'client/public/art-review/hero-foundation02/comparison.png',
    'client/public/art-review/hero-foundation02/browser-validation.json',
    'docs/HERO_CHARACTER_FOUNDATION_02_REVIEW.md',
    'tasks/CODEX_CURRENT_TASK.md',
]


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT, text=True).strip()


def main():
    reply = subprocess.run(['git', 'credential', 'fill'], cwd=ROOT,
        input='protocol=https\nhost=github.com\n\n', text=True,
        capture_output=True, check=True).stdout
    credential = dict(line.split('=', 1) for line in reply.splitlines() if '=' in line)

    def github(path):
        request = Request('https://api.github.com/repos/'+REPO+path, headers={
            'Authorization': 'Bearer '+credential['password'],
            'Accept': 'application/vnd.github+json', 'User-Agent': 'Narulem-art-integrity'})
        with urlopen(request, timeout=60) as response:
            return json.load(response)

    commit = github('/git/ref/heads/main')['object']['sha']
    if commit != git('rev-parse', 'HEAD'):
        raise RuntimeError('Remote main moved; synchronize before verifying')
    verified = {}
    for path in FILES:
        blob = git('rev-parse', commit+':'+path)
        content = base64.b64decode(github('/git/blobs/'+blob)['content'])
        remote_hash = hashlib.sha256(content).hexdigest()
        local = (ROOT/path).read_bytes()
        text_normalized = Path(path).suffix in ('.json','.html','.md')
        expected = local.replace(b'\r\n',b'\n') if text_normalized else local
        if remote_hash != hashlib.sha256(expected).hexdigest():
            raise RuntimeError('Remote content differs from local delivery')
        verified[path] = {'blob': blob, 'sha256': remote_hash, 'bytes': len(content), 'gitTextLfNormalization': text_normalized}
    record = {'status': 'PASS', 'repository': REPO, 'branch': 'main',
        'verifiedCommit': commit, 'method': 'Remote GitHub ref plus eight downloaded Git blobs; SHA256 compared with delivery, Git LF normalization for text',
        'files': verified, 'aestheticApproval': 'pending', 'proxy05cExecuted': False}
    (ROOT/'art/characters/hero-foundation02/remote-verification.json').write_text(
        json.dumps(record, indent=2)+'\n', encoding='utf-8')
    print(json.dumps({'status': 'PASS', 'verifiedCommit': commit, 'remoteFilesRead': len(verified)}))


if __name__ == '__main__':
    try:
        main()
    except Exception as exc:
        print('HERO02_REMOTE_VERIFICATION_FAILED', type(exc).__name__)
        raise SystemExit(1)
