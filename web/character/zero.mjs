import { addPerformance } from "./performance.mjs";
/* Original parametric Sefr character. Inject the pinned Three.js namespace. */
export const ZERO_IDENTITY = Object.freeze({
  revision: 'zero-3d-v1', id: 'sefr', name: 'صفر', fictional: true,
  heightMeters: 1.83, age: 24, frontAxis: '+Z', upAxis: '+Y',
  palette: Object.freeze({skin: 0xb77c56, skinLight: 0xc98d68, hair: 0x241d21,
    hairHighlight: 0x38282d, eyes: 0x492c20, jacket: 0xf4e6d0,
    shirt: 0x429c99, trousers: 0x263b40, shoes: 0xd8c6a7, sole: 0x51463d,
    petroleum: 0x092c35, gold: 0xf0ab58}),
  poses: Object.freeze(['idle', 'wave', 'walk', 'think', 'point']),
  expressions: Object.freeze(['neutral', 'happy', 'curious', 'concerned']),
});

/* A ring skin: elliptical cross-sections x=sin(theta), z=cos(theta). */
function shell(THREE, rings, segments, min=0, max=2*Math.PI) {
  const pos=[], indices=[];
  for (const [y,rx,rz,z=0] of rings) {
    for (let j=0;j<=segments;j++) {
      const a=min+(max-min)*j/segments;
      pos.push(rx*Math.sin(a),y,z+rz*Math.cos(a));
    }
  }
  for (let i=0;i<rings.length-1;i++) for (let j=0;j<segments;j++) {
    const a=i*(segments+1)+j, b=a+segments+1;
    indices.push(a,a+1,b,b,a+1,b+1);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setIndex(indices);g.computeVertexNormals();return g;
}

/* All measurements are fixed meters; no random source, images, fonts or external calls. */
export function createZeroCharacter(THREE, options={}) {
  if (!THREE?.Group || !THREE?.MeshStandardMaterial) throw new TypeError('Three.js namespace required');
  const p=ZERO_IDENTITY.palette;
  const mat=(color,roughness=.83,extra={})=>new THREE.MeshStandardMaterial({color,roughness,...extra});
  const materials={ skin:mat(p.skin,.84), skinLight:mat(p.skinLight,.85), ear:mat(0x986047),
    hair:mat(p.hair,.88), hairHi:mat(p.hairHighlight,.87), brow:mat(0x2d2020),
    white:mat(0xfaf5e9,.55), iris:mat(p.eyes,.5), pupil:mat(0x191719,.48),
    lip:mat(0x633f3a,.9), jacket:mat(p.jacket,.94,{side:THREE.DoubleSide}),
    jacketSeam:mat(0xcebaa0,.91,{side:THREE.DoubleSide}), shirt:mat(p.shirt,.94),
    trousers:mat(p.trousers,.95), shoes:mat(p.shoes,.91), sole:mat(p.sole,.96),
    button:mat(0xad997c,.8), lace:mat(0xf4e6d0,.97),};
  const group=new THREE.Group();group.name='Sefr / zero-3d-v1';
  const mesh=(parent,geometry,material,x=0,y=0,z=0,name='')=>{
    const v=new THREE.Mesh(geometry,material);v.position.set(x,y,z);v.name=name;
    v.castShadow=true;v.receiveShadow=true;parent.add(v);return v;
  };
  const ell=(parent,x,y,z,sx,sy,sz,m,name='',w=16,h=12)=>{
    const v=mesh(parent,new THREE.SphereGeometry(1,w,h),m,x,y,z,name);v.scale.set(sx,sy,sz);return v;
  };
  const box=(parent,x,y,z,w,h,d,m,name='')=>mesh(parent,new THREE.BoxGeometry(w,h,d),m,x,y,z,name);
  const tube=(parent,points,r,m,name='')=>mesh(parent,
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(v=>new THREE.Vector3(...v))),16,r,6,false),m,0,0,0,name);
  const joint=(parent,x,y,z,name)=>{const a=new THREE.Group();a.position.set(x,y,z);a.name=name;parent.add(a);return a;};
  const torso=joint(group,0,0,0,'body');
  const shirtRings=[[.827,.141,.090,0],[.87,.153,.102,0],[.99,.151,.101,0],[1.13,.172,.102,0],[1.27,.20,.101,0],[1.325,.171,.089,0],[1.36,.091,.071,0],[1.375,.073,.064,0]];
  mesh(torso,shell(THREE,shirtRings,28),materials.shirt,0,0,0,'teal shirt');
  // Open jacket shell: the front gap exposes the shirt at all viewing angles.
  const jacketRings=[[.865,.164,.115,0],[.89,.165,.118,0],[1.03,.168,.113,0],[1.17,.191,.116,0],[1.30,.218,.115,0],[1.347,.173,.092,0],[1.367,.085,.077,0]];
  mesh(torso,shell(THREE,jacketRings,30,.50,2*Math.PI-.50),materials.jacket,0,0,0,'open cream jacket');
  for (const s of [-1,1]) {
    // Lapels: visible fabric folds, not floating accessories.
    const lapel=new THREE.BufferGeometry();
    lapel.setAttribute('position',new THREE.Float32BufferAttribute([
      s*.075,1.365,.074, s*.143,1.318,.107, s*.090,1.227,.129,
      s*.039,1.309,.119],3));lapel.setIndex([0,1,2,0,2,3]);lapel.computeVertexNormals();
    mesh(torso,lapel,materials.jacketSeam,0,0,.001,'rolled lapel');
    const pocket=box(torso,s*.12,1.05,.109,.068,.075,.009,materials.jacketSeam,'jacket pocket');pocket.rotation.z=-s*.065;
    box(torso,s*.12,1.084,.119,.074,.011,.007,materials.jacket,'pocket welt').rotation.z=-s*.065;
  }
  for (const y of [1.035,1.13,1.225]) ell(torso,-.084,y,.113,.010,.010,.005,materials.button,'wooden jacket button',10,7);
  ell(torso,0,1.393,0,.073,.075,.065,materials.skin,'neck');
  // Pelvis and articulated legs.
  mesh(torso,shell(THREE,[[.775,.125,.082],[.805,.150,.096],[.87,.153,.102],[.914,.143,.094]],24),materials.trousers,0,0,0,'pelvis');
  const legs=[];
  for (const side of [-1,1]) {
    const hip=joint(torso,side*.084,.854,0,side<0?'right hip':'left hip');
    mesh(hip,new THREE.CylinderGeometry(.090,.076,.37,14),materials.trousers,0,-.183,0,'upper trouser leg');
    ell(hip,0,-.354,0,.079,.095,.075,materials.trousers,'knee joint');
    const knee=joint(hip,0,-.366,0,'knee');
    mesh(knee,new THREE.CylinderGeometry(.073,.057,.392,14),materials.trousers,0,-.189,0,'tapered lower trouser leg');
    ell(knee,0,-.381,0,.069,.023,.070,materials.trousers,'trouser hem');
    const ankle=joint(knee,0,-.403,0,'ankle');
    ell(ankle,0,-.029,.044,.072,.054,.13,materials.shoes,'sand canvas sneaker');
    ell(ankle,0,-.057,.051,.075,.025,.134,materials.sole,'rubber sole');
    for(let i=0;i<3;i++) box(ankle,0,.001-i*.003,.025+i*.028,.076,.008,.009,materials.lace,'shoe lace');
    legs.push({hip,knee,ankle,side});
  }
  // Sleeved articulated arms and hands; shoulders have joint caps.
  const arms=[];
  for(const side of [-1,1]) {
    const shoulder=joint(torso,side*.211,1.31,0,side<0?'right shoulder':'left shoulder');
    mesh(shoulder,shell(THREE,[[-.267,.061,.061],[-.20,.068,.067],[-.105,.075,.074],[-.035,.077,.075],[.012,.052,.054],[.027,.001,.001]],18),materials.jacket,0,0,0,'shaped upper jacket sleeve');
    const elbow=joint(shoulder,0,-.268,0,'elbow');
    mesh(elbow,shell(THREE,[[-.218,.052,.049],[-.160,.054,.052],[-.065,.058,.056],[.012,.062,.059],[.037,.033,.031],[.043,.001,.001]],18),materials.jacket,0,0,0,'shaped forearm sleeve');
    mesh(elbow,new THREE.CylinderGeometry(.055,.058,.033,14),materials.jacketSeam,0,-.207,0,'jacket cuff');
    const wrist=joint(elbow,0,-.228,0,'wrist');
    ell(wrist,0,-.047,.008,.050,.077,.035,materials.skin,'hand');
    ell(wrist,-side*.035,-.025,.018,.024,.044,.023,materials.skin,'thumb').rotation.z=-side*.40;
    arms.push({shoulder,elbow,wrist,side});
  }
  // Head and individual modules, +Z front.
  const head=joint(torso,0,1.57,.008,'head pivot');
  const faceGeometry=new THREE.SphereGeometry(1,32,24);
  const facePosition=faceGeometry.getAttribute('position');
  for(let i=0;i<facePosition.count;i++) {
    const y=facePosition.getY(i), chin=Math.max(0,-y);
    facePosition.setXYZ(i,facePosition.getX(i)*.154*(1-.18*chin),y*.190,facePosition.getZ(i)*.137*(1-.04*chin)+.020*chin);
  }
  faceGeometry.computeVertexNormals();mesh(head,faceGeometry,materials.skin,0,0,0,'sculpted face');
  for(const side of [-1,1]) {
    ell(head,side*.151,-.015,.002,.033,.059,.023,materials.skin,'ear',14,10);
    ell(head,side*.164,-.016,.016,.017,.032,.011,materials.ear,'inner ear',12,8);
  }
  ell(head,0,-.006,.132,.022,.046,.023,materials.skinLight,'nose bridge');
  ell(head,0,-.035,.151,.031,.023,.023,materials.skinLight,'nose tip');
  ell(head,-.022,-.042,.143,.017,.013,.017,materials.skin,'nostril wing');
  ell(head,.022,-.042,.143,.017,.013,.017,materials.skin,'nostril wing');
  const eyes=[],brows=[];
  for(const side of [-1,1]) {
    const eye=joint(head,side*.061,.024,.119,'eye');eye.rotation.y=side*.09;
    ell(eye,0,0,0,.041,.023,.014,materials.white,'eye white',20,12);
    ell(eye,-side*.004,.001,.017,.015,.016,.006,materials.iris,'iris',18,12);
    ell(eye,-side*.004,.001,.024,.007,.009,.003,materials.pupil,'pupil',16,10);
    ell(eye,-side*.004-.003,.007,.028,.004,.004,.002,materials.white,'catchlight',10,7);
    eyes.push(eye);
    const brow=joint(head,side*.062,.078,.115,'brow');
    tube(brow,[[-.043,-.004,0],[-.018,.006,.007],[.012,.006,.008],[.040,-.002,0]],.008,materials.brow,'eyebrow');
    brows.push({brow,side});
  }
  // Non-masked parametric scalp (shorter at front, covers back and temples).
  const scalpPositions=[],scalpIndices=[],rows=12,cols=40;
  for(let i=0;i<=rows;i++) for(let j=0;j<=cols;j++) {
    const a=j/cols*Math.PI*2;
    const front=(1+Math.cos(a))*.5;
    const bottom=2.45-1.58*front+.07*Math.sin(a); // asymmetrical hairline
    const theta=.004+(bottom-.004)*i/rows;
    scalpPositions.push(.16*Math.sin(theta)*Math.sin(a),.195*Math.cos(theta)+.013,.141*Math.sin(theta)*Math.cos(a)-.003);
  }
  for(let i=0;i<rows;i++) for(let j=0;j<cols;j++) {const a=i*(cols+1)+j,b=a+cols+1;scalpIndices.push(a,b,a+1,b,b+1,a+1);}
  const scalp=new THREE.BufferGeometry();scalp.setAttribute('position',new THREE.Float32BufferAttribute(scalpPositions,3));scalp.setIndex(scalpIndices);scalp.computeVertexNormals();
  mesh(head,scalp,materials.hair,0,0,0,'short dark scalp');
  // Fixed overlapping sculptural waves. They sweep diagonally from his right toward his left.
  const waves=[[-.104,.145,.041,.061,.052,.095,-.40],[-.065,.169,.045,.076,.047,.097,-.40],[-.019,.185,.040,.082,.044,.094,-.48],
    [.045,.174,.034,.083,.045,.090,-.51],[.092,.147,.025,.065,.044,.088,-.44],
    [-.111,.126,.075,.044,.035,.065,-.36],[-.055,.140,.101,.091,.032,.066,-.30],
    [.025,.143,.105,.094,.035,.052,-.30],[.085,.123,.090,.061,.034,.048,-.37]];
  for(let i=0;i<waves.length;i++) {
    const [x,y,z,sx,sy,sz,rz]=waves[i];const v=ell(head,x,y,z,sx,sy,sz,i%3===0?materials.hairHi:materials.hair,'swept hair wave '+(i+1),16,10);v.rotation.z=rz;v.rotation.y=.20;
  }
  // Thin mouth curve swaps by expression; cheek volumes remain canonical.
  const mouths={};
  const mouthLine={neutral:[[-.034,-.088,.123],[-.015,-.090,.137],[0,-.091,.139],[.016,-.089,.135],[.034,-.086,.123]],
    happy:[[-.044,-.080,.125],[-.023,-.092,.139],[0,-.097,.142],[.024,-.091,.139],[.044,-.079,.125]],
    curious:[[-.026,-.086,.13],[-.009,-.092,.138],[.015,-.091,.137],[.034,-.082,.125]],
    concerned:[[-.035,-.098,.124],[-.014,-.090,.137],[.012,-.090,.137],[.035,-.098,.124]]};
  for(const [name,pts] of Object.entries(mouthLine)){mouths[name]=tube(head,pts,.0037,materials.lip,'mouth '+name);mouths[name].visible=false;}
  const setExpression=(name='neutral')=>{
    if(!ZERO_IDENTITY.expressions.includes(name))throw new RangeError('Unknown expression: '+name);
    for(const [n,v] of Object.entries(mouths))v.visible=n===name;
    for(const [idx,{brow,side}] of brows.entries()) {
      brow.position.y=.078+(name==='curious'&&side===1?.021:name==='happy'?.005:0);
      brow.rotation.z=name==='concerned'?-side*.24:name==='curious'&&side===1?.13:0;
      eyes[idx].scale.y=name==='happy'?.84:name==='concerned'?1.02:1;
    }
    group.userData.expression=name;return name;
  };
  const setPose=(name='idle')=>{
    if(!ZERO_IDENTITY.poses.includes(name))throw new RangeError('Unknown pose: '+name);
    torso.rotation.set(0,0,0);torso.position.set(0,0,0);head.rotation.set(0,0,0);
    for(const {shoulder,elbow,wrist,side} of arms){shoulder.rotation.set(.03,0,side*.12);elbow.rotation.set(-.07,0,0);wrist.rotation.set(0,0,0);}
    for(const {hip,knee,ankle,side} of legs){hip.rotation.set(0,0,side*.025);knee.rotation.set(0,0,0);ankle.rotation.set(0,0,0);}
    if(name==='wave'){arms[1].shoulder.rotation.set(-.14,0,1.30);arms[1].elbow.rotation.set(-.23,0,1.11);arms[1].wrist.rotation.set(0,.15,-.15);head.rotation.z=-.055;}
    if(name==='walk'){legs[0].hip.rotation.x=-.22;legs[1].hip.rotation.x=.22;legs[1].knee.rotation.x=.21;arms[0].shoulder.rotation.x=.21;arms[1].shoulder.rotation.x=-.20;torso.position.y=.006;}
    if(name==='think'){arms[1].shoulder.rotation.set(-.30,0,.32);arms[1].elbow.rotation.set(-1.92,0,-.48);arms[1].wrist.rotation.y=-.25;head.rotation.z=.10;head.rotation.x=.035;}
    if(name==='point'){arms[1].shoulder.rotation.set(-1.49,0,.16);arms[1].elbow.rotation.set(-.08,0,0);head.rotation.y=.12;}
    group.userData.pose=name;return name;
  };
  setPose(options.pose??'idle');setExpression(options.expression??'neutral');
  // Consumers can inspect named joints, but animation is not performed automatically.
  group.userData.identityRevision=ZERO_IDENTITY.revision;
  if(options.performance) return addPerformance({THREE,group,torso,head,arms,legs,eyes,brows,mouths,materials,mat,mesh,tube,joint,ell,setPose,setExpression,identity:ZERO_IDENTITY});
  return {group,setPose,setExpression,identity:ZERO_IDENTITY};
}
