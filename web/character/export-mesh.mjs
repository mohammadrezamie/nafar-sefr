// Offline geometry bridge for the exact browser-authored model; no external assets.
import * as THREE from '../vendor/three.module.min.js';
import { createZeroCharacter } from './zero.mjs';
const [pose='idle',expression='neutral']=process.argv.slice(2);
const model=createZeroCharacter(THREE,{pose,expression,performance:true});
model.group.updateMatrixWorld(true);
const meshes=[];
model.group.traverseVisible(object=>{
  if(!object.isMesh)return;
  const pos=object.geometry.getAttribute('position'),normal=object.geometry.getAttribute('normal');
  const normalMatrix=new THREE.Matrix3().getNormalMatrix(object.matrixWorld);
  const vertices=[],normals=[];
  for(let i=0;i<pos.count;i++) {
    vertices.push(...new THREE.Vector3().fromBufferAttribute(pos,i).applyMatrix4(object.matrixWorld).toArray());
    normals.push(...new THREE.Vector3().fromBufferAttribute(normal,i).applyMatrix3(normalMatrix).normalize().toArray());
  }
  const index=object.geometry.index?.array??Array.from({length:pos.count},(_,i)=>i);
  meshes.push({id:object.name,color:object.material.color.getHexString(),positions:vertices,normals,indices:Array.from(index)});
});
process.stdout.write(JSON.stringify({revision:model.identity.revision,geometryRevision:model.geometryRevision,pose,expression,meshes}));
