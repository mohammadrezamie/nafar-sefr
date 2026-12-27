import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.min.js';
import {createApartment, WORLD_IDENTITY} from './apartment.mjs';
import {createZeroCharacter, ZERO_IDENTITY} from '../character/zero.mjs';
function meshCount(group){let meshes=0,textures=0;group.traverse(o=>{if(o.isMesh){meshes++;if(o.material.map)textures++;}});return {meshes,textures};}
function snapshot(group){group.updateMatrixWorld(true);const box=new T.Box3().setFromObject(group);return {min:box.min.toArray(),max:box.max.toArray(),...meshCount(group)};}
test('procedural cutaway apartment is deterministic and uses no photographic textures',()=>{let a=createApartment(T),b=createApartment(T);assert.deepEqual(snapshot(a.group),snapshot(b.group));assert.ok(meshCount(a.group).meshes>180);assert.equal(meshCount(a.group).textures,0);assert.equal(a.identity,WORLD_IDENTITY);});
test('canonical props are distinct real geometry with stable locations',()=>{const {group,key,trunk,door,rug}=createApartment(T);group.updateMatrixWorld(true);assert.ok(key.children.length>=4);assert.ok(trunk.children.length>=5);assert.ok(door.children.length>=4);assert.ok(rug.children.length>=30);assert.deepEqual(trunk.position.toArray(),[-1.95,0,-1.47]);assert.ok(key.getWorldPosition(new T.Vector3()).y>.65);assert.ok(door.getObjectByName('open door')||door.name==='open door');});
test('fixed character can be inserted in the room and presented in every documented pose',()=>{const a=createApartment(T),c=createZeroCharacter(T);a.group.add(c.group);c.group.position.fromArray(WORLD_IDENTITY.objects.character);assert.equal(ZERO_IDENTITY.frontAxis,'+Z');for(const pose of ZERO_IDENTITY.poses)c.setPose(pose);for(const x of ZERO_IDENTITY.expressions)c.setExpression(x);assert.ok(snapshot(c.group).meshes>=20);assert.equal(meshCount(c.group).textures,0);});
