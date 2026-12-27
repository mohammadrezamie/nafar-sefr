import { CAMERA_IDS } from '../web/world/camera.mjs';
import { actions, geometryRevision, phonemes } from '../web/character/performance.mjs';
import assert from 'node:assert/strict';
import { readFileSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { initialState, stateHash, validateInput, validateState } from '../src/engine.mjs';
import { ZERO_IDENTITY } from '../web/character/zero.mjs';
import { WORLD_IDENTITY } from '../web/world/apartment.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dir = 'episodes/0001/';
const index = JSON.parse(readFileSync(root+'brand/reference-index.json'));
const { fixed, variable } = index;
const required = new Set();
function bytes(path) {
  assert.match(path, /^[\w.-]+(?:\/[\w.-]+)*$/);
  const file = resolve(root, path);
  assert(file.startsWith(root) && file === root+path && file === realpathSync(file), path);
  const data = readFileSync(file);
  assert(data.length, path);
  required.add(path);
  return data;
}
const digest = path => createHash('sha256').update(bytes(path)).digest('hex');
const json = path => JSON.parse(bytes(path));
const text = path => bytes(path).toString('utf8').trim();
const equal = assert.deepStrictEqual;

export function validateProduction(p = json(dir+'production.json')) {
  // Stage zero admits exactly the initial story. New episodes require verified chain replay.
  equal(variable.episode, 1);
  equal(variable.state, 'state/world.json');
  for (const [key, file] of Object.entries({
    input:'input.json', storyboard:'storyboard.json', caption:'caption.fa.txt',
    narration:'narration.fa.txt', cover:'cover-spec.json', googlePrompt:'GOOGLE_PROMPT.md'
  })) equal(variable[key], dir+file);
  equal(variable.production, dir+'production.json');
  const state = json(variable.state), input = json(variable.input);
  validateInput(input);
  validateState(state);
  equal(state, initialState(input));
  equal(variable.canonicalScene, {location:state.world.location, action:state.world.action,
    characterIds:['sefr'], voiceSlots:['sefr.fa.v1']});
  equal(index.identity, 'brand/character/identity.json');
  equal(index.characterModel,'web/character/zero.mjs');
  equal(index.worldModel,'web/world/apartment.mjs');
  equal(index.viewer,'web/index.html');
  equal(fixed.voiceRegistry,'brand/voice/voices.json');
  const identity = json(index.identity), registry = json(fixed.voiceRegistry);
  equal(identity.id, 'sefr');
  equal(identity.revision, ZERO_IDENTITY.revision);
  equal(index.referenceRevision, identity.revision);
  equal(new Set(registry.voices.map(v=>v.slot)).size, registry.voices.length);
  const actor = registry.voices.find(v=>v.speakerId==='sefr');
  equal(actor.slot, 'sefr.fa.v1');
  equal([actor.provider,actor.providerVoiceId,actor.referenceAudio,actor.referenceAudioSha256],
    [null,null,null,null]);
  const story = json(variable.storyboard), cover = json(variable.cover);
  equal([story.episode,cover.episode,story.language,story.fictional],[1,1,'fa-IR',true]);
  equal([story.canonicalInput,story.canonicalWorld,story.characterIdentity,story.referenceViewer,
    story.audio.voiceRegistry], ['input.json','../../state/world.json','../../brand/character/identity.json',
    '../../web/index.html','../../brand/voice/voices.json']);
  equal([story.audio.narrationSpeaker,story.audio.voiceSlot,story.audio.narrationRequired],
    ['sefr',actor.slot,true]);
  equal([cover.source, cover.mode, cover.width, cover.height],
    [index.viewer,'character-three-quarter',1080,1920]);
  equal([story.vertical.width,story.vertical.height,story.vertical.suggestedDurationSeconds],[1080,1920,32]);
  equal(story.choice.ids,state.nextChoices);
  equal(story.choice.default,state.defaultChoice);
  equal(Object.keys(story.choice.labels),state.nextChoices);
  const lines = text(variable.narration).split(/\r?\n/);
  const caption = text(variable.caption);
  assert(caption.includes(story.disclosure));
  for (const copy of [...lines, caption, cover.titleFa, cover.subtitleFa,
    ...Object.values(story.choice.labels), ...story.shots.map(s=>s.caption)]) {
    assert(/\p{Script=Arabic}/u.test(copy) && !/[a-z0-9]/i.test(copy), 'Persian copy required');
  }
  equal(lines.length,6);
  equal(story.shots.map(s=>s.id),['opening','room','world','decision']);
  const props = [[],['rug','trunk','key'],['door'],['door','trunk','key']];
  let cursor = 0;
  const shots = story.shots.map(({id,timeSeconds:[from,to],pose,expression},i)=>{
    equal(from,cursor);
    assert(Number.isInteger(to) && to>from);
    cursor = to;
    assert(CAMERA_IDS.includes(id) && actions.includes(pose));
    assert(identity.model.poses.includes(pose) && fixed.poses.includes(pose));
    assert(identity.model.expressions.includes(expression) && fixed.expressions.includes(expression));
    for (const key of props[i]) assert(Object.hasOwn(WORLD_IDENTITY.objects,key));
    return {id,start:from*30,end:to*30,camera:id,gesture:pose,face:expression,props:props[i]};
  });
  equal(cursor,32);
  equal(p.speechTargets.length,lines.length);
  cursor = 0;
  const speechTargets = p.speechTargets.map(({start,end},i)=>{
    assert(Number.isInteger(start) && Number.isInteger(end) &&
      start>=cursor && end>start && end<=960, 'invalid speech window');
    cursor=end;
    return {cue:'sefr-0'+(i+1),line:i+1,start,end};
  });
  equal(p, {
    schemaVersion:1, episode:1, stateHash:stateHash(state), inputHash:stateHash(input),
    geometryRevision, visemes:Object.keys(phonemes), identityRevision:identity.revision,voiceRevision:registry.revision,scene:WORLD_IDENTITY.id,
    actor:'sefr',speaker:'sefr',voiceSlot:actor.slot,providerVerified:false,audioTiming:null,
    music:'original-or-rights-cleared',seed:1,fps:30,durationSeconds:32,
    durationRangeSeconds:[20,35],frameCount:960,shots,speechTargets
  });
  for (const hash of [p.stateHash,p.inputHash]) assert(text(variable.googlePrompt).includes(hash));
  for (const file of ['brand/reference-index.json',dir+'production.json',index.characterBible,
    'brand/fonts/Vazirmatn-LICENSE.txt','web/world/camera.mjs','web/world/details.mjs','web/vendor/THREE-LICENSE.txt','web/character/performance.mjs',
    index.characterModel,index.worldModel,index.viewer, fixed.voiceBible,fixed.skillsCatalog,
    fixed.growthPlaybook,fixed.plannedCast,fixed.plannedCastModel,fixed.plannedNeighborhoodModel,
    ...fixed.rules,...fixed.fonts,...fixed.prompts,'RENDER_PROMPT.md','brand/fonts/Noto-LICENSE.txt',
    'web/vendor/three.module.min.js','web/vendor/three.core.min.js','web/viewer.mjs','web/styles.css']) bytes(file);
  equal(fixed.geometryRevision,geometryRevision);
  equal(fixed.typography,'brand/fonts/styles.json');
  const styles=json(fixed.typography);
  equal(Object.keys(styles.sha256).sort(),[...fixed.fonts].sort());
  for(const path of fixed.fonts) equal(digest(path),styles.sha256[path]);
  assert(fixed.fonts.length>=3 && fixed.derivedReferences.length>=13);
  for (const image of fixed.derivedReferences) {
    assert(image.path.startsWith('brand/references/'));
    equal(digest(image.path),image.sha256);
    equal(image.futureReferenceOnly,image.path.startsWith('brand/references/planned-'));
  }
  return {production:p, required:[...required].sort()};
}

if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(validateProduction()));
}
