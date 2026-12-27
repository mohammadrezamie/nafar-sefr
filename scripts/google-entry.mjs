import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {validateProduction} from './validate-production.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const read=path=>readFileSync(root+path,'utf8').trim();
const json=path=>JSON.parse(read(path));
const hash=data=>createHash('sha256').update(data).digest('hex');
const skills=['scene-audit','cinematic-storyboarding','shot-continuity','frame-by-frame-html',
  'character-performance','voice-continuity','dialogue-mix','original-score',
  'persian-copy','persian-typography','timed-persian-review','vertical-video','story-continuity'];

export function entry(){
  const {production:p,required}=validateProduction();
  const {variable:v}=json('brand/reference-index.json');
  const id=String(p.episode).padStart(4,'0'),dir='episodes/'+id+'/';
  assert.equal(v.direction,dir+'direction.json');
  const direction=json(v.direction), story=json(v.storyboard);
  assert.deepEqual(Object.keys(direction),p.shots.map(s=>s.id));
  const narration=read(v.narration).split(/\r?\n/);
  const inputs=[v.state,v.input,v.production,v.storyboard,v.direction,v.narration,v.caption,v.cover,v.googlePrompt];
  const guides=skills.map(name=>'skills/'+name+'/SKILL.md');
  const fixed=[...new Set([...required,...guides,'web/vendor/THREE-LICENSE.txt',
    'brand/ASSET_MANIFEST.md','docs/ASSET_RIGHTS.md','brand/REFERENCE_POLICY.md',
    'web/world/README.md','docs/PRIVACY.md','web/world/details.mjs','brand/reference-index.json'
  ])].filter(path=>!inputs.includes(path)).sort();
  const shots=p.shots.map((s,i)=>{
    const d=direction[s.id];
    assert.deepEqual(Object.keys(d),['acting','sound']);
    assert([d.acting,d.sound].every(x=>typeof x==='string' && x.trim().length>0));
    return '### '+s.id+' · frames '+s.start+'–'+(s.end-1)+'\n\n'+d.acting+'\n\n'+d.sound+
      '\n\nPersian emphasis copy\n\n'+story.shots[i].caption;
  });
  const lines=p.speechTargets.map(c=>'**'+c.cue+' · ['+c.start+', '+c.end+')**\n\n'+narration[c.line-1]);
  const prompt=read('RENDER_PROMPT.md').split('```text\n')[1].split('```')[0].trim();
  const populated=prompt.replace('[EPISODE_ID]',id).replace('[COMMIT_SHA]','Use the source commit resolved in step 1 above')
    .replace('[STATE_HASH]',p.stateHash).replace('[INPUT_HASH]',p.inputHash).replace('[EPISODE_PATH]',dir);
  const text=[
    '# Google production entry · Nafar Sefr · episode '+id,
    'Owner-operated Google only. Produce the requested downloadable Reel and companion files in this session if supported. Never post, schedule, modify GitHub or access private accounts.',
    '## 1. Lock this source once',
    'For a GitHub main link, resolve HEAD of main to its full commit SHA before reading files. Use the same revision throughout. If your interface cannot import it, ask for the ordinary GitHub Code → Download ZIP. For that ZIP, use the 40-character Git commit in the archive comment (Python zipfile.ZipFile.comment), then enter the single top-level folder. For a custom portable archive use PORTABLE_MANIFEST.json → sourceCommit. Never mix revisions.',
    'Check GOOGLE_INPUTS.json against the supplied files (SHA-256 of raw bytes). Its fixed and episodeInputs lists are the complete production checklist. Offline check from the extracted root with Node 22+ after source review: node scripts/google-entry.mjs. Record the resolved SHA as sourceCommit in delivery.json. If the origin, inputs, 3D execution, Persian speech, alignment or export cannot be verified, identify the exact limitation. Do not invent results.',
    '## 2. Read the production inputs',
    inputs.map(path=>'- '+path).join('\n'),
    'Read brand/reference-index.json and the fixed files in GOOGLE_INPUTS.json. Use the following guides in order. Other development tools, test fixtures and vendor examples are outside the creative brief.',
    guides.map(path=>'- '+path).join('\n'),
    '## 3. Locked direction',
    populated,
    read(v.googlePrompt).split('## Copy/paste instruction for Google')[1].trim(),
    '## 4. Shot and sound direction',
    ...shots,
    '## 5. Exact spoken lines · '+p.voiceSlot,
    'These half-open frame ranges are targets. Align to actual approved audio. Speak only the Persian lines below. The caption and direction notes are silent.',
    ...lines,
    '## 6. Return this exact caption separately',
    read(v.caption)
  ].join('\n\n')+'\n';
  const files={};
  for(const path of [...fixed,...inputs]){
    assert.equal(realpathSync(root+path),root+path);
    const data=readFileSync(root+path);
    files[path]={bytes:data.length,sha256:hash(data)};
  }
  files['GOOGLE.md']={bytes:Buffer.byteLength(text),sha256:hash(text)};
  const manifest={schemaVersion:1,episode:id,entry:'GOOGLE.md',fixed,episodeInputs:inputs,files};
  return {'GOOGLE.md':text,'GOOGLE_INPUTS.json':JSON.stringify(manifest,null,2)+'\n'};
}
export function checkEntry(){
  for(const [path,data] of Object.entries(entry())){
    if(readFileSync(root+path,'utf8')!==data)throw Error('Stale '+path+' — run node scripts/google-entry.mjs --write after reviewing inputs');
  }
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  if(process.argv[2]==='--write'){
    for(const [path,data] of Object.entries(entry()))writeFileSync(root+path,data);
  }
  checkEntry();
  console.log('Google handoff verified');
}
