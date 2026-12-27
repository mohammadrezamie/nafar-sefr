import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.min.js';
import {sampleCamera, applyDaylight, CAMERA_IDS} from './camera.mjs';
import {createApartment} from './apartment.mjs';

test('shot tracks hold their anchors inside the portrait frame in both seek directions',()=>{
  const key=createApartment(T).key.getWorldPosition(new T.Vector3()).toArray();
  const anchors={
    opening:[[.15,1.63,.65],[.15,1.90,.65]],
    key:[key],
    room:[key,[1.67,1,-2.17],[.15,1.68,.65]],
    world:[[.15,1.68,.65],[1.67,1,-2.17]],
    decision:[[.15,1.68,.65],[1.67,1,-2.17]],
    neighborhood:[[2.15,1,-1]]
  };
  for(const id of CAMERA_IDS){
    const track=Array.from({length:150},(_,i)=>sampleCamera(id,i,150));
    assert.notDeepEqual(track[0],track.at(-1));
    for(let i=149;i>=0;i--){
      const sample=sampleCamera(id,i,150);
      assert.deepEqual(sample,track[i]);
      const camera=new T.PerspectiveCamera(sample.fov,9/16,.05,60);
      camera.position.fromArray(sample.position);
      camera.lookAt(...sample.target);
      camera.updateMatrixWorld();
      for(const point of anchors[id]){
        const v=new T.Vector3(...point).project(camera);
        assert.ok(v.toArray().every(n=>Math.abs(n)<1),id+' '+i+' '+v.toArray());
      }
    }
  }
  for(const args of [['constructor',0,1],['key',1,1],['room',-.5,2],['key',0,0]])
    assert.throws(()=>sampleCamera(...args),RangeError);
});
test('daylight is reversible and respects the reference noon',()=>{
  const sun=new T.DirectionalLight(),hemi=new T.HemisphereLight();
  applyDaylight(sun,hemi,0);
  assert.ok(sun.intensity<2);
  applyDaylight(sun,hemi);
  assert.deepEqual(sun.position.toArray(),[-4,7,5]);
  assert.equal(hemi.intensity,2.25);
  assert.equal(sun.color.getHexString(),'fff0d4');
  assert.throws(()=>applyDaylight(sun,hemi,NaN));
});
