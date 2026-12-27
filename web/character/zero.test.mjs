import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import * as THREE from '../vendor/three.module.min.js';
import { createZeroCharacter, ZERO_IDENTITY } from './zero.mjs';

const identity=JSON.parse(readFileSync(new URL('../../brand/character/identity.json',import.meta.url)));
const meshSnapshots=group=>{group.updateMatrixWorld(true);const out=[];group.traverse(o=>{if(o.isMesh)out.push([o.name,o.visible,...o.matrixWorld.elements]);});return out;};

test('canonical source and identity JSON agree',()=>{
  assert.equal(identity.revision,ZERO_IDENTITY.revision);
  assert.equal(identity.name,ZERO_IDENTITY.name);
  assert.equal(identity.heightMeters,ZERO_IDENTITY.heightMeters);
  assert.equal(identity.fictional,true);
  assert.deepEqual(identity.model.poses,ZERO_IDENTITY.poses);
  assert.deepEqual(identity.model.expressions,ZERO_IDENTITY.expressions);
  for(const key of ['skin','hair','eyes','jacket','shirt','trousers','shoes','sole'])assert.equal(parseInt(identity.canonicalAppearance[key].slice(1),16),ZERO_IDENTITY.palette[key]);
});
test('actual geometry is finite, within intended bounds, and centered at ground',()=>{
  const {group}=createZeroCharacter(THREE);
  const b=new THREE.Box3().setFromObject(group);
  assert.ok(Math.abs(b.min.y)<.005);
  assert.ok(Math.abs(b.max.y-ZERO_IDENTITY.heightMeters)<.015);
  assert.ok(Math.abs((b.min.x+b.max.x)/2)<.01);
  let meshCount=0,triangles=0;
  group.traverse(o=>{if(!o.isMesh)return;meshCount++;const points=o.geometry.getAttribute('position');assert.ok(points.count>0);assert.ok(Array.from(points.array).every(Number.isFinite));triangles+=o.geometry.index.count/3;});
  assert.equal(meshCount,74);assert.equal(triangles,17924);
});
test('instances have independent state, all named poses are reversible and valid',()=>{
  const a=createZeroCharacter(THREE), b=createZeroCharacter(THREE);
  const neutral=meshSnapshots(a.group);
  assert.deepEqual(meshSnapshots(b.group),neutral);
  for(const pose of ZERO_IDENTITY.poses){assert.equal(a.setPose(pose),pose);if(pose!=='idle')assert.notDeepEqual(meshSnapshots(a.group),neutral);}
  a.setPose('idle');assert.deepEqual(meshSnapshots(a.group),neutral);assert.deepEqual(meshSnapshots(b.group),neutral);
  assert.throws(()=>a.setPose('random'),/Unknown pose/);
});
test('each expression has exactly one visible mouth and resets deterministically',()=>{
  const a=createZeroCharacter(THREE);const baseline=meshSnapshots(a.group);
  for(const expression of ZERO_IDENTITY.expressions){a.setExpression(expression);const mouths=[];a.group.traverse(o=>{if(o.isMesh&&o.name.startsWith('mouth ')&&o.visible)mouths.push(o.name);});assert.deepEqual(mouths,[`mouth ${expression}`]);}
  a.setExpression('neutral');assert.deepEqual(meshSnapshots(a.group),baseline);
  assert.throws(()=>a.setExpression('unsupported'),/Unknown expression/);
});

// Independent constructor runs must give identical authored vertices; the character cannot be a bitmap sprite.
test('geometry is original deterministic mesh data, without textured sprites',()=>{
  const digest=group=>{const h=createHash('sha256');group.traverse(o=>{
    assert.ok(!o.isSprite);
    if(!o.isMesh)return;
    assert.equal(o.material.map,null);
    assert.equal(o.material.alphaMap,null);
    assert.equal(o.material.normalMap,null);
    h.update(o.name);
    for(const a of ['position','normal'])h.update(Buffer.from(o.geometry.getAttribute(a).array.buffer));
    h.update(Buffer.from(o.geometry.index.array.buffer));
  });return h.digest('hex');};
  assert.equal(digest(createZeroCharacter(THREE).group),digest(createZeroCharacter(THREE).group));
});
