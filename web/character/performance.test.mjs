import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.min.js';
import {createZeroCharacter} from './zero.mjs';
import {geometryRevision,actions,articulation,phonemes} from './performance.mjs';

const actor=()=>createZeroCharacter(T,{performance:true});
const snapshot=group=>{
  const out=[];
  group.traverse(o=>out.push(...o.matrixWorld.elements));
  out.push(...group.getObjectByName('lower lip').geometry.attributes.position.array);
  return out;
};
test('v2 is bounded and retains skin, joints and scale',()=>{
  const a=actor();
  assert.equal(a.geometryRevision,geometryRevision);
  let count=0,triangles=0;
  a.group.traverse(o=>{if(o.isMesh){count++;triangles+=o.geometry.index.count/3;}});
  assert.equal(count,103);assert.equal(triangles,23588);
  const bounds=new T.Box3().setFromObject(a.group,true);
  assert.ok(Math.abs(bounds.max.y-1.83)<.035);
  assert.ok(Math.abs(bounds.min.y)<.005);
});
test('absolute replay of every action after arbitrary seeks',()=>{
  const a=actor();
  for(const action of actions){
    const sample=()=>snapshot(a.seek(28,{action,gazeX:1,expression:'curious'}));
    const first=sample();
    a.seek(118,{action:'walk'});a.seek(55,{action:'pickup'});
    assert.deepEqual(sample(),first);
    assert.ok(first.every(Number.isFinite));
  }
});
test('all visemes alter oral geometry, silence and other speakers restore rest',()=>{
  const a=actor();
  const cue={start:5,end:15,viseme:'A'};
  const mouth=(frame,cues)=>Array.from(a.seek(frame,{cues}).getObjectByName('lower lip').geometry.attributes.position.array).join();
  const samples=new Set(Object.keys(phonemes).map(viseme=>mouth(10,[{...cue,viseme}])));
  assert.equal(samples.size,Object.keys(phonemes).length);
  assert.equal(mouth(15,[cue]),mouth(10,[{...cue,speaker:'narrator'}]));
  assert.equal(mouth(4,[cue]),mouth(15,[cue]));
  const cues=[cue,{start:15,end:26,viseme:'MBP'}];
  const jaw=[12,13,14,15,16,17].map(frame=>articulation(frame,cues)[0]);
  assert.ok(jaw.every((v,i)=>!i||v<jaw[i-1]));
  assert.equal(jaw.at(-1),0);
  for(const bad of [[cue,cue],[{...cue,viseme:'unknown'}],[{...cue,end:4}]]){
    assert.throws(()=>a.seek(6,{cues:bad}),RangeError);
  }
  assert.throws(()=>a.seek(.3),RangeError);
});
test('stance foot remains fixed in world coordinates during travel',()=>{
  const a=actor();
  for(let f=0;f<=13;f++){
    a.seek(f,{action:'walk'});
    const ankle=a.joints.legs[0].ankle.getWorldPosition(new T.Vector3());
    assert.ok(Math.abs(ankle.y-.082)<1e-6);
    assert.ok(Math.abs(ankle.z-.16)<1e-6);
  }
});
test('turn alternates planted feet and keeps each stance ankle level',()=>{
  const a=actor();
  for(let f=0;f<=36;f++){
    a.seek(f,{action:'turn'});
    const {ankle}=a.joints.legs[f<18?0:1];
    const expected=f<18?[-.103,.082,0]:[0,.082,-.103];
    assert.ok(ankle.getWorldPosition(new T.Vector3()).distanceTo(new T.Vector3(...expected))<1e-6);
    const up=new T.Vector3(0,1,0).applyQuaternion(ankle.getWorldQuaternion(new T.Quaternion()));
    assert.ok(up.y>.999999);
  }
});
test('body crossfade keeps speech and is independent of seek history',()=>{
  const a=actor(), transition={from:'point',start:600,end:612};
  const options={action:'think',transition,cues:[{start:598,end:616,viseme:'O'}]};
  const pose=f=>snapshot(a.seek(f,options));
  const mid=pose(606);
  assert.deepEqual(pose(600),snapshot(a.seek(600,{...options,action:'point',transition:null})));
  assert.deepEqual(pose(612),snapshot(a.seek(612,{...options,transition:null})));
  assert.deepEqual(pose(606),mid);
  assert.throws(()=>a.seek(606,{transition:{...transition,end:600}}));
});
