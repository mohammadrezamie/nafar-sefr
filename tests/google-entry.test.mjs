import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {checkEntry} from '../scripts/google-entry.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url));
test('ordinary GitHub archive contains the complete current brief without substitutions',()=>{
  checkEntry();
  const brief=read('GOOGLE.md').toString();
  assert.doesNotMatch(brief,/\[(COMMIT_SHA|EPISODE_ID|STATE_HASH|INPUT_HASH|EPISODE_PATH)\]/);
  const v=JSON.parse(read('brand/reference-index.json')).variable;
  const manifest=JSON.parse(read('GOOGLE_INPUTS.json'));
  assert.equal(manifest.episode,'0001');
  assert.deepEqual(manifest.episodeInputs.sort(),Object.values(v).filter(x=>typeof x==='string').sort());
  assert(brief.endsWith(read(v.caption).toString().trim()+'\n'));
  for(const line of read(v.narration).toString().trim().split('\n'))assert(brief.includes(line));
  for(const key of ['original-score','dialogue-mix','shot-continuity']){
    assert(manifest.fixed.includes('skills/'+key+'/SKILL.md'));
  }
  assert.equal(new Set([...manifest.episodeInputs,...manifest.fixed]).size,manifest.fixed.length+manifest.episodeInputs.length);
  for(const [path,meta] of Object.entries(manifest.files)){
    assert.equal(read(path).length,meta.bytes);
    assert.equal(createHash('sha256').update(read(path)).digest('hex'),meta.sha256);
  }
});
