"""Install reviewed reference outputs from both browser checks in a single directory."""
import hashlib, json, shutil, sys
from pathlib import Path
from PIL import Image

root=Path(__file__).resolve().parents[1]
src=Path(sys.argv[1])
index=root/'brand/reference-index.json'
data=json.loads(index.read_text())
qa=json.loads((src/'qa-result.json').read_text())
if qa['status']!='pass' or qa['views']!=14:
    raise ValueError('review the browser run')
mapping={
    'room-wide':'apartment-wide','room-portrait':'apartment-portrait','cinematic-vertical':'apartment-cinematic',
    'nafar-sefr-avatar':'zero-avatar','reserved-neighborhood-cinematic-portrait':'planned-neighborhood-cinematic',
    'rtl':'subtitle-proof',
}
for key in ['mina-portrait','farhad-portrait','neighborhood-wide','neighborhood-portrait']:
    mapping['reserved-'+key]='planned-'+key
for key in ['reference-mobile','reference-lab','planned-cast','zero-actions','zero-contact','zero-expressions','zero-grip','zero-visemes','key-reference']:
    mapping[key]=key
pairs={k+'.png':v+'.png' for k,v in mapping.items()}
pairs['zero-turnaround.jpg']='zero-turnaround.jpg'
rows=[]
for filename,name in sorted(pairs.items()):
    path='brand/references/'+name
    with Image.open(src/filename) as img:
        img.verify()
        width,height=img.size
    rows.append(dict(path=path,sha256=hashlib.sha256((src/filename).read_bytes()).hexdigest(),
                     width=width,height=height,source='WebGL browser QA / '+filename,
                     futureReferenceOnly=name.startswith('planned-')))
for filename,name in pairs.items():
    shutil.copyfile(src/filename,root/'brand/references'/name)
data['fixed']['derivedReferences']=rows
index.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
shutil.copyfile(src/'qa-result.json',root/'docs/reference-qa.json')
