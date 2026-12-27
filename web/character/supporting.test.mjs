import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import * as THREE from '../vendor/three.module.min.js';
import { createSupportingCharacter, SUPPORTING_IDENTITIES, SUPPORTING_POSES, SUPPORTING_EXPRESSIONS } from './supporting.mjs';
import { createZeroCharacter,ZERO_IDENTITY } from './zero.mjs';

const metadata=JSON.parse(readFileSync(new URL('../../brand/character/supporting.json',import.meta.url)));
const voices=JSON.parse(readFileSync(new URL('../../brand/voice/voices.json',import.meta.url)));
function geometryHash(group){const h=createHash('sha256');group.traverse(o=>{assert.ok(!o.isSprite);if(!o.isMesh)return;assert.equal(o.material.map,null);assert.equal(o.material.alphaMap,null);assert.ok(Array.from(o.geometry.getAttribute('position').array).every(Number.isFinite));for(const key of ['position','normal'])h.update(Buffer.from(o.geometry.getAttribute(key).array.buffer));h.update(Buffer.from(o.geometry.index.array.buffer));});return h.digest('hex');}
function snapshot(group){group.updateMatrixWorld(true);const out=[];group.traverse(o=>{if(o.isMesh)out.push([o.name,o.visible,...o.matrixWorld.elements]);});return out;}

test('unique planned character identities and voice slots agree with metadata',()=>{
  assert.equal(metadata.status,'planned-reference-only');assert.equal(Object.keys(SUPPORTING_IDENTITIES).length,2);
  for(const a of metadata.characters){const b=SUPPORTING_IDENTITIES[a.id];assert.equal(a.revision,b.revision);assert.equal(a.voiceSlot,b.voiceSlot);assert.equal(a.displayName,b.displayName);assert.equal(a.heightMeters,b.heightMeters);assert.equal(a.fictional,true);for(const [k,v] of Object.entries(a.palette))assert.equal(parseInt(v.slice(1),16),b.palette[k]);}
  assert.equal(new Set([ZERO_IDENTITY.id,...Object.keys(SUPPORTING_IDENTITIES)]).size,3);
  assert.throws(()=>createSupportingCharacter(THREE,'unassigned'),/Unknown supporting character/);
});
test('actual untextured mesh geometry is deterministic, distinct across all three characters',()=>{
  const hashes=[geometryHash(createZeroCharacter(THREE).group)];for(const id of Object.keys(SUPPORTING_IDENTITIES)){const a=geometryHash(createSupportingCharacter(THREE,id).group);assert.equal(a,geometryHash(createSupportingCharacter(THREE,id).group));hashes.push(a);}assert.equal(new Set(hashes).size,3);
});
test('default pose origins and heights stable, expressions reset and instances independent',()=>{
  for(const id of Object.keys(SUPPORTING_IDENTITIES)){
    const a=createSupportingCharacter(THREE,id),b=createSupportingCharacter(THREE,id),bounds=new THREE.Box3().setFromObject(a.group),start=snapshot(a.group);
    assert.ok(Math.abs(bounds.min.y)<1e-8);assert.ok(Math.abs(bounds.max.y-a.identity.heightMeters)<1e-8);
    for(const pose of SUPPORTING_POSES){a.setPose(pose);if(pose!=='idle')assert.notDeepEqual(snapshot(a.group),start);}
    a.setPose('idle');assert.deepEqual(snapshot(a.group),start);
    for(const expression of SUPPORTING_EXPRESSIONS){a.setExpression(expression);const mouths=[];a.group.traverse(o=>{if(o.isMesh&&o.visible&&o.name.startsWith('mouth '))mouths.push(o.name);});assert.deepEqual(mouths,[`mouth ${expression}`]);}
    a.setExpression('neutral');assert.deepEqual(snapshot(a.group),start);assert.deepEqual(snapshot(b.group),start);
  }
});
test('four permanent distinct casting slots pending provider assignment; no voice IDs or audio invented',()=>{
  const slots=voices.voices.map(v=>v.slot),speakerIds=voices.voices.map(v=>v.speakerId);assert.equal(new Set(slots).size,4);assert.deepEqual(speakerIds,['narrator','sefr','mina','farhad']);
  assert.equal(voices.policy.narratorVoiceStableAcrossEpisodes,true);assert.equal(voices.policy.noRealPersonImitation,true);
  for(const v of voices.voices){assert.equal(v.provider,null);assert.equal(v.providerVoiceId,null);assert.equal(v.referenceAudio,null);assert.equal(v.referenceAudioSha256,null);assert.equal(v.locale,'fa-IR');assert.ok(v.sampleFa.length>20);}
});
