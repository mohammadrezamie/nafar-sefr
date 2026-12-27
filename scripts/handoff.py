"""Verify a trusted source bundle against its expected Git revision and print the Google brief."""
import argparse
import hashlib
import json
import re
import zipfile

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('archive')
parser.add_argument('revision')
args=parser.parse_args()
with zipfile.ZipFile(args.archive) as z:
    manifest=json.loads(z.read('PORTABLE_MANIFEST.json'))
    sha=manifest['sourceCommit']
    if (manifest['mode']!='immutable-checkout' or manifest['schemaVersion']!=2 or
        not re.fullmatch('[a-f0-9]{40}',args.revision) or sha!=args.revision):
        parser.error('expected an immutable matching release')
    names=manifest['files']
    if sorted(z.namelist())!=sorted([*names,'PORTABLE_MANIFEST.json']):
        parser.error('unexpected or duplicate path')
    for path,entry in names.items():
        data=z.read(path)
        if len(data)!=entry['bytes'] or hashlib.sha256(data).hexdigest()!=entry['sha256']:
            parser.error('bad checksum for '+path)
    episode=manifest['episode']
    directory='episodes/'+episode+'/'
    production=manifest['production']
    if production!=json.loads(z.read(directory+'production.json')):
        parser.error('episode differs from manifest')
    brief=z.read('RENDER_PROMPT.md').decode().split('```text\n')[1].split('```')[0]
    for key,value in dict(EPISODE_ID=episode,COMMIT_SHA=sha,EPISODE_PATH=directory,
                          STATE_HASH=production['stateHash'],INPUT_HASH=production['inputHash']).items():
        if brief.count('['+key+']')!=1:
            parser.error('update brief template')
        brief=brief.replace('['+key+']',value)
    print('https://github.com/mohammadrezamie/nafar-sefr/tree/'+sha)
    print(brief)
    print(z.read(directory+'GOOGLE_PROMPT.md').decode())
