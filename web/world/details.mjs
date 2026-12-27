/** Batch repeated inlays locally to keep anchors independently movable. */
export function inlays(T, parent, name, pieces) {
  const block = new T.BoxGeometry();
  const mesh = new T.InstancedMesh(block, new T.MeshStandardMaterial({roughness:.74}), pieces.length);
  const piece = new T.Object3D();
  for (const [i,[material,x,y,z,w,h,d,yaw=0,roll=0]] of pieces.entries()) {
    piece.position.set(x,y,z);
    piece.scale.set(w,h,d);
    piece.rotation.set(0,yaw,roll);
    piece.updateMatrix();
    mesh.setMatrixAt(i,piece.matrix);
    mesh.setColorAt(i,material.color);
  }
  mesh.name = name;
  mesh.receiveShadow = true;
  mesh.computeBoundingSphere();
  parent.add(mesh);
  return mesh;
}
