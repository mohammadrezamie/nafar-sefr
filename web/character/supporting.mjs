/** Original secondary character reference geometry. No textures, real likenesses, or automatic story activation. */
const frozen=(value)=>{if(value&&typeof value==='object'){Object.values(value).forEach(frozen);Object.freeze(value);}return value;};
export const SUPPORTING_IDENTITIES=frozen({
  mina:{id:'mina',revision:'mina-3d-v1',displayName:'مینا',fictional:true,status:'planned-reference-only',age:31,heightMeters:1.65,voiceSlot:'mina.fa.v1',
    palette:{skin:0xa96848,hair:0x402a27,eyes:0x57372d,jacket:0x9b596b,shirt:0xe7d8bf,trousers:0x343e47,shoes:0x70534a}},
  farhad:{id:'farhad',revision:'farhad-3d-v1',displayName:'فرهاد',fictional:true,status:'planned-reference-only',age:53,heightMeters:1.76,voiceSlot:'farhad.fa.v1',
    palette:{skin:0xc99b76,hair:0x626264,eyes:0x514037,jacket:0x6e8774,shirt:0xc5a365,trousers:0x4b454a,shoes:0x614538}},
});
export const SUPPORTING_POSES=Object.freeze(['idle','wave','think']);
export const SUPPORTING_EXPRESSIONS=Object.freeze(['neutral','happy','curious']);
const TAU=Math.PI*2;
function skinShell(THREE,rings,steps=24,start=0,end=TAU){
  const vertices=[],indices=[];
  for(const [y,x,z,offset=0] of rings)for(let j=0;j<=steps;j++){const a=start+(end-start)*j/steps;vertices.push(x*Math.sin(a),y,offset+z*Math.cos(a));}
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<steps;j++){const a=i*(steps+1)+j,b=a+steps+1;indices.push(a,a+1,b,b,a+1,b+1);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();return g;
}
export function createSupportingCharacter(THREE,id,options={}){
  const identity=SUPPORTING_IDENTITIES[id];if(!identity)throw new RangeError('Unknown supporting character: '+id);
  if(!THREE?.Group)throw new TypeError('Three.js namespace required');
  const mina=id==='mina',p=identity.palette;
  const mat=(color,extra={})=>new THREE.MeshStandardMaterial({color,roughness:.88,...extra});
  const m={skin:mat(p.skin),ear:mat(mina?0x854d3d:0xad775c),hair:mat(p.hair),hairHi:mat(mina?0x5c3a31:0x88868a),eyes:mat(p.eyes),
    white:mat(0xfaf5e9),pupil:mat(0x191719),mouth:mat(0x68423a),jacket:mat(p.jacket,{side:THREE.DoubleSide}),seam:mat(mina?0x774455:0x506754),shirt:mat(p.shirt),trousers:mat(p.trousers),shoes:mat(p.shoes),sole:mat(0x453b35),glasses:mat(0x776042),button:mat(mina?0xe7ba9c:0x635444)};
  const group=new THREE.Group();group.name=identity.revision;group.userData.identityRevision=identity.revision;
  const mesh=(parent,g,material,x=0,y=0,z=0,name='')=>{const o=new THREE.Mesh(g,material);o.name=name;o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o;};
  const ell=(parent,x,y,z,sx,sy,sz,material,name='',u=18,v=12)=>{const o=mesh(parent,new THREE.SphereGeometry(1,u,v),material,x,y,z,name);o.scale.set(sx,sy,sz);return o;};
  const box=(parent,x,y,z,w,h,d,material,name='')=>mesh(parent,new THREE.BoxGeometry(w,h,d),material,x,y,z,name);
  const tube=(parent,points,r,material,name='')=>mesh(parent,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(x=>new THREE.Vector3(...x))),18,r,6,false),material,0,0,0,name);
  const joint=(parent,x,y,z,name)=>{const o=new THREE.Group();o.name=name;o.position.set(x,y,z);parent.add(o);return o;};
  // Shared meter-scale anatomy. Each identity selects a distinctly shaped torso and face.
  const s=mina?1:1.065,hipY=mina?.77:.81,shoulderY=mina?1.19:1.25,half=mina?.174:.223;
  const base=joint(group,0,0,0,'body');
  const chest=mina?.169:.218,waist=mina?.119:.178,hipWidth=mina?.150:.175;
  mesh(base,skinShell(THREE,[[hipY-.028,hipWidth,.09*s],[hipY+.04,hipWidth,.10*s],[hipY+.16,waist,.099*s],[shoulderY-.12,chest,.107*s],[shoulderY+.025,chest*.78,.081*s],[shoulderY+.062,.069*s,.060*s]]),m.shirt,0,0,0,'inner shirt');
  mesh(base,skinShell(THREE,[[hipY-.04,hipWidth+.013,.105*s],[hipY+.06,hipWidth+.015,.114*s],[hipY+.16,waist+.015,.114*s],[shoulderY-.12,chest+.016,.118*s],[shoulderY+.025,chest*.82,.095*s],[shoulderY+.059,.071*s,.064*s]],30,.39,TAU-.39),m.jacket,0,0,0,mina?'plum cardigan':'sage jacket');
  for(const side of [-1,1]){
    const lap=box(base,side*(mina?.083:.102),shoulderY-.043,.105*s,mina?.049:.058,.135,.012,m.seam,'folded lapel');lap.rotation.z=side*.19;
    box(base,side*(mina?.103:.137),hipY+.13,.111*s,.061,.061,.008,m.seam,'pocket');
  }
  for(let i=0;i<3;i++)ell(base,-.058*s,hipY+.10+i*.092,.115*s,.008,.008,.005,m.button,'cardigan button',10,7);
  ell(base,0,shoulderY+.082,0,.061*s,.074*s,.060*s,m.skin,'neck');
  mesh(base,skinShell(THREE,[[hipY-.06,hipWidth*.83,.078*s],[hipY-.012,hipWidth,.100*s],[hipY+.06,hipWidth,.103*s]]),m.trousers,0,0,0,'pelvis');
  const legs=[];
  for(const side of [-1,1]){
    const hip=joint(base,side*(mina?.073:.091),hipY,0,'hip');const l=hipY/2-.022;
    mesh(hip,new THREE.CylinderGeometry(mina?.072:.084,mina?.055:.067,l,16),m.trousers,0,-l/2,0,'upper leg');
    const knee=joint(hip,0,-l,0,'knee');mesh(knee,new THREE.CylinderGeometry(mina?.055:.068,.050,l-.022,16),m.trousers,0,-(l-.022)/2,0,'lower leg');
    const ankle=joint(knee,0,-l+.009,0,'ankle');ell(ankle,0,-.015,.034,.064*s,.047,.105*s,m.shoes,'shoe');ell(ankle,0,-.030,.035,.067*s,.020,.109*s,m.sole,'sole');legs.push({hip,knee,ankle,side});
  }
  const arms=[];
  for(const side of [-1,1]){
    const shoulder=joint(base,side*half,shoulderY-.015,0,'shoulder');
    mesh(shoulder,skinShell(THREE,[[-.229*s,.052*s,.052*s],[-.17*s,.059*s,.059*s],[-.07*s,.065*s,.065*s],[.004,.056*s,.056*s],[.026,.001,.001]],18),m.jacket,0,0,0,'shaped upper sleeve');
    const elbow=joint(shoulder,0,-.229*s,0,'elbow');
    mesh(elbow,skinShell(THREE,[[-.202*s,.043*s,.043*s],[-.12*s,.050*s,.049*s],[.013,.053*s,.053*s],[.035,.001,.001]],18),m.jacket,0,0,0,'shaped lower sleeve');
    const wrist=joint(elbow,0,-.20*s,0,'wrist');ell(wrist,0,-.049*s,.005,.041*s,.069*s,.031*s,m.skin,'hand');ell(wrist,-side*.030*s,-.022*s,.015,.020*s,.034*s,.018*s,m.skin,'thumb');arms.push({shoulder,elbow,wrist,side});
  }
  const headY=mina?1.445:1.565,rx=mina?.132:.154,ry=mina?.177:.176,rz=mina?.118:.133;
  const head=joint(base,0,headY,0,'head pivot');
  const faceGeometry=new THREE.SphereGeometry(1,28,20),fp=faceGeometry.getAttribute('position');
  for(let i=0;i<fp.count;i++){const y=fp.getY(i),jaw=Math.max(0,-y);fp.setXYZ(i,fp.getX(i)*rx*(1-(mina?.22:.06)*jaw),y*ry,fp.getZ(i)*rz+.016*jaw);}
  faceGeometry.computeVertexNormals();mesh(head,faceGeometry,m.skin,0,0,0,'authored face');
  for(const side of [-1,1]){ell(head,side*rx,-.011,0,.024,.044,.020,m.skin,'ear');ell(head,side*(rx+.008),-.011,.013,.012,.025,.009,m.ear,'inner ear');}
  ell(head,0,-.006,rz-.002,mina?.018:.023,.037,.021,m.skin,'nose bridge');ell(head,0,-.031,rz+.015,mina?.025:.031,.020,.022,m.skin,'nose tip');
  const brows=[],eyes=[];
  for(const side of [-1,1]){
    const x=side*rx*.43,eye=joint(head,x,.026,rz*.845,'eye');eye.rotation.y=side*.12;
    ell(eye,0,0,0,mina?.036:.041,.020,.012,m.white,'eye white');ell(eye,0,.001,.011,.014,.014,.007,m.eyes,'iris');ell(eye,0,.001,.016,.007,.008,.004,m.pupil,'pupil');ell(eye,-.004,.007,.020,.003,.003,.002,m.white,'eye catchlight');eyes.push(eye);
    const brow=joint(head,x,.073,rz*.84,'brow');tube(brow,[[-.035,-.003,0],[-.013,.007,.006],[.013,.007,.007],[.035,-.002,0]],mina?.005:.007,m.hair,'eyebrow');brows.push({brow,side});
  }
  // Distinct hair and older beard/glasses silhouettes, not recolored copies of Sefr.
  if(mina){
    ell(head,0,.059,-.035,rx*1.04,.139,.118,m.hair,'chestnut swept hair cap');
    ell(head,-.063,.118,.027,.077,.068,.094,m.hair,'left center-part hair wave').rotation.z=-.42;
    ell(head,.063,.118,.027,.077,.068,.094,m.hairHi,'right center-part hair wave').rotation.z=.42;
    ell(head,0,-.063,-.130,.077,.073,.064,m.hair,'low bun');
    for(const side of [-1,1])ell(head,side*.116,.010,-.020,.028,.096,.091,m.hair,'side hair taper');
  }else{
    ell(head,0,.078,-.027,rx*1.015,.112,.132,m.hair,'short gray hair');
    ell(head,-.043,.133,.046,.086,.051,.097,m.hairHi,'gray side sweep').rotation.z=-.28;
    ell(head,.065,.115,.029,.067,.053,.092,m.hair,'cropped hair on side');
    for(const side of [-1,1])ell(head,side*.143,.007,-.021,.020,.071,.075,m.hairHi,'salt and pepper sideburn');
    ell(head,0,-.111,.033,.128,.071,.101,m.hair,'trim beard');
    ell(head,0,-.063,rz+.002,.049,.015,.008,m.hair,'mustache');
    for(const side of [-1,1]){let ring=mesh(head,new THREE.TorusGeometry(.049,.0045,8,32),m.glasses,side*.066,.026,rz+.023,'round bronze glasses');ring.rotation.y=side*.04;}
    tube(head,[[-.018,.032,rz+.024],[0,.041,rz+.028],[.018,.032,rz+.024]],.004,m.glasses,'glasses bridge');
    for(const side of [-1,1])tube(head,[[side*.115,.045,rz+.017],[side*.151,.044,.043],[side*.155,.015,-.005]],.004,m.glasses,'glasses temple');
  }
  const shapes={neutral:[[-.025,-.091,rz*.91],[-.010,-.093,rz+.002],[.010,-.093,rz+.002],[.025,-.091,rz*.91]],
    happy:[[-.035,-.085,rz*.92],[-.012,-.096,rz+.008],[.012,-.096,rz+.008],[.035,-.085,rz*.92]],
    curious:[[-.022,-.093,rz*.94],[0,-.096,rz+.004],[.025,-.085,rz*.94]]};
  const mouths={};for(const [name,pts] of Object.entries(shapes)){mouths[name]=tube(head,pts,.0039,m.mouth,'mouth '+name);mouths[name].visible=false;}
  const setExpression=(name='neutral')=>{if(!SUPPORTING_EXPRESSIONS.includes(name))throw new RangeError('Unknown expression: '+name);for(const [n,o] of Object.entries(mouths))o.visible=n===name;for(const [{brow,side},idx] of brows.map((v,i)=>[v,i])){brow.rotation.z=name==='curious'&&side===1?.20:0;brow.position.y=.073+(name==='curious'&&side===1?.014:0);eyes[idx].scale.y=name==='happy'?.88:1;}group.userData.expression=name;return name;};
  const setPose=(name='idle')=>{if(!SUPPORTING_POSES.includes(name))throw new RangeError('Unknown pose: '+name);head.rotation.set(0,0,0);for(const {shoulder,elbow,wrist,side} of arms){shoulder.rotation.set(.01,0,side*.11);elbow.rotation.set(-.04,0,0);wrist.rotation.set(0,0,0);}for(const {hip,knee,ankle,side} of legs){hip.rotation.set(0,0,side*.022);knee.rotation.set(0,0,0);ankle.rotation.set(0,0,0);}if(name==='wave'){const a=arms[mina?1:0];a.shoulder.rotation.z=a.side*1.25;a.elbow.rotation.z=a.side*1.08;head.rotation.z=-a.side*.06;}if(name==='think'){const a=arms[1];a.shoulder.rotation.set(-.32,0,.30);a.elbow.rotation.set(-1.32,0,-.42);head.rotation.z=.08;}group.userData.pose=name;return name;};
  // Ground and exact declared height are enforced by uniform scale and origin alignment,
  // rather than altering the identity-specific geometry from scene to scene.
  setPose('idle');setExpression('neutral');group.updateMatrixWorld(true);
  const bounds=new THREE.Box3().setFromObject(group),height=bounds.max.y-bounds.min.y;
  const normalization=identity.heightMeters/height;group.scale.setScalar(normalization);base.position.y=-bounds.min.y;
  setPose(options.pose??'idle');setExpression(options.expression??'neutral');
  return {group,setPose,setExpression,identity};
}
