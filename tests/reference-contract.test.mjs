import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { validateInput,validateState } from '../src/engine.mjs';
import {ZERO_IDENTITY} from '../web/character/zero.mjs';
const root=new URL('../',import.meta.url);
const readJson=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
test('reference index, engine state and episode production pack agree',async()=>{
 const index=await readJson('brand/reference-index.json');const state=await readJson(index.variable.state);
 const input=await readJson(index.variable.input), story=await readJson(index.variable.storyboard);
 assert.doesNotThrow(()=>validateInput(input));assert.doesNotThrow(()=>validateState(state));
 assert.equal(index.variable.episode,state.episode);assert.equal(input.episode,state.episode);assert.equal(story.episode,state.episode);
 assert.equal(index.referenceRevision,ZERO_IDENTITY.revision);
 assert.equal(index.variable.canonicalScene.location,state.world.location);
 assert.equal(index.variable.canonicalScene.action,state.world.action);
 assert.deepEqual(story.choice.ids,state.nextChoices);assert.equal(story.choice.default,state.defaultChoice);
 assert.equal(story.videoCreator,'Owner-operated Google AI');
 assert.equal(index.constraints.videoGenerationInRepository,false);
 assert.equal(index.constraints.manualOwnerPublication,true);
 assert.equal(input.mode,'initial');assert.ok(Object.values(input.metrics).every(v=>v===null));
 const paths=[index.identity,index.characterBible,index.characterModel,index.worldModel,index.viewer,...index.fixed.rules,...index.fixed.fonts,...index.fixed.prompts,index.fixed.voiceRegistry,index.fixed.voiceBible,index.fixed.skillsCatalog,index.fixed.growthPlaybook,index.fixed.plannedCast,index.fixed.plannedCastModel,index.fixed.plannedNeighborhoodModel,index.variable.input,index.variable.state,index.variable.storyboard,index.variable.narration,index.variable.caption,index.variable.cover,index.variable.googlePrompt];
 for(const p of paths){assert.ok(p&&!p.startsWith('/')&&!p.split('/').includes('..'),p);assert.ok((await fs.stat(new URL(p,root))).isFile(),p);}
});
test('voice casting is distinct, unassigned in v0 and supporting cast is strictly reserved',async()=>{
 const voices=await readJson('brand/voice/voices.json'),supporting=await readJson('brand/character/supporting.json'),index=await readJson('brand/reference-index.json');
 assert.equal(voices.locale,'fa-IR');assert.equal(voices.policy.distinctVoicePerCharacter,true);
 const slots=voices.voices.map(v=>v.slot);assert.equal(slots.length,new Set(slots).size);assert.ok(slots.includes('narrator.fa.v1'));
 assert.ok(voices.voices.every(v=>v.providerVoiceId===null&&v.referenceAudio===null&&v.referenceAudioSha256===null&&/[\u0600-\u06ff]/u.test(v.sampleFa)));
 for(const c of supporting.characters){assert.ok(slots.includes(c.voiceSlot));assert.ok(!index.variable.canonicalScene.characterIds.includes(c.id));}
 assert.deepEqual(index.variable.canonicalScene.characterIds,['sefr']);
 assert.deepEqual(index.variable.canonicalScene.voiceSlots,['sefr.fa.v1']);
});

test('derived references have exact hashes and explicit future-only labels',async()=>{
 const index=await readJson('brand/reference-index.json');
 for(const item of index.fixed.derivedReferences){
  assert.match(item.path,/^brand\/references\//);
  const bytes=await fs.readFile(new URL(item.path,root));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),item.sha256,item.path);
  assert.equal(item.futureReferenceOnly,item.path.split('/').at(-1).startsWith('planned-'));
  assert.ok(item.width>100&&item.height>100);
 }
 assert.ok(index.fixed.derivedReferences.some(x=>x.path.endsWith('zero-avatar.png')&&x.width===1080&&x.height===1080));
});
