// Absolute 30 Hz control samples. These illustrative phoneme classes require
// alignment to delivered speech, never inference from Persian letters.
export const geometryRevision='sefr-performance-v2';
export const phonemes=Object.freeze({
  REST:'silence', MBP:'m b p', A:'ɒ æ', I:'i j', O:'o', U:'u', FV:'f v',
  E:'e s z ʃ ʒ tʃ dʒ k g x ɣ h ʔ', L:'l t d n ɾ'
});
// jaw excursion, lip half-width, protrusion, exposed enamel, tongue
const shapes={
  REST:[0,.036,0,0,0], MBP:[0,.032,.003,0,0], A:[.039,.042,0,.006,.010],
  I:[.013,.051,0,.006,0], O:[.028,.024,.006,.002,.003], U:[.015,.016,.008,0,0],
  FV:[.007,.036,.001,.006,0], E:[.021,.045,0,.006,.003], L:[.024,.033,0,.005,.014]
};
export const actions=Object.freeze(['idle','wave','walk','point','think','sit','stand','reach','hold','pickup','turn','lift']);
const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(x,hi));
const smooth=x=>{const t=clamp(x);return t*t*(3-2*t);};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export function articulation(frame,cues=[]){
  if(!Number.isSafeInteger(frame)||frame<0||!Array.isArray(cues))throw new RangeError('Invalid sample');
  let end=0;
  for(const cue of cues){
    if(!Number.isSafeInteger(cue.start)||!Number.isSafeInteger(cue.end)||cue.start<end||
       cue.end<=cue.start||!Object.hasOwn(shapes,cue.viseme))throw new RangeError('Invalid cue');
    end=cue.end;
  }
  const i=cues.findIndex(c=>frame>=c.start&&frame<c.end);
  const own=c=>c&&(c.speaker??'sefr')==='sefr';
  const c=cues[i];
  if(!own(c)||c.viseme==='REST')return shapes.REST.slice();
  // Blend the common boundary from both sides. Silence always has priority.
  const length=Math.min(2,(c.end-c.start)/2);
  const left=frame+.5-c.start,right=c.end-frame-.5;
  const prev=cues[i-1],next=cues[i+1];
  if(left<length&&own(prev)&&prev.end===c.start)
    return mix(shapes[prev.viseme],shapes[c.viseme],smooth(.5+.5*left/length));
  if(right<length&&own(next)&&next.start===c.end)
    return mix(shapes[next.viseme],shapes[c.viseme],smooth(.5+.5*right/length));
  return shapes[c.viseme].slice();
}

export function addPerformance(rig){
  const {THREE,group,head,torso,arms,legs,eyes,brows,mouths,materials:m,mat,mesh,tube,joint,ell,identity}=rig;
  group.userData.geometryRevision=geometryRevision;
  for(const v of Object.values(mouths))head.remove(v);
  // One continuous indexed surface per oral layer. Every strip meets
  // at the same two commissures, with the enamel and tongue inside the gap.
  const samples=32;
  function strip(name,color){
    const g=new THREE.BufferGeometry(),indices=[];
    const position=new THREE.Float32BufferAttribute(new Float32Array((samples+1)*9),3);
    for(let i=0;i<samples;i++)for(let row=0;row<2;row++){
      const n=i*3+row;
      indices.push(n,n+3,n+1,n+1,n+3,n+4);
    }
    g.setIndex(indices);g.setAttribute('position',position);
    const v=mesh(head,g,mat(color,.7,{side:THREE.DoubleSide}),0,0,0,name);
    v.frustumCulled=false;
    return (i,x,y,h,z,bulge,slope=0)=>{
      for(let j=0;j<3;j++)position.setXYZ(3*i+j,x,y+j*h/2,z+j*slope/2+(j===1?bulge:0));
      if(i===samples){position.needsUpdate=true;g.computeVertexNormals();}
    };
  }
  const upper=strip('upper lip',0x84483d),lower=strip('lower lip',0xad6051);
  const philtrum=strip('philtrum blend',m.skin.color),chinBand=strip('chin blend',m.skin.color);
  const cavity=strip('oral cavity',0x421f23),teeth=strip('upper incisors',0xf3ddc8),tongue=strip('tongue',0xbc655f);
  const face=head.getObjectByName('sculpted face').geometry;
  const vertices=face.attributes.position,rest=vertices.array.slice();
  function mouth(shape,corners,cheek){
    const [jaw,width,pout,enamel,tip]=shape;
    for(let i=0;i<=samples;i++){
      const t=2*i/samples-1,a=1-t*t,x=t*width;
      const seam=-.089+corners*t*t+.0015*t;
      const top=seam+.22*jaw*a,bottom=seam-.78*jaw*a;
      const z=.129-.007*t*t+pout*a;
      cavity(i,x,bottom,jaw*a,z,0);
      teeth(i,x,top-enamel*a,enamel*a,z+.0008,.001*a);
      tongue(i,x,bottom,tip*a*a,z+.0007,.001*a);
      const lipHeight=(.006+.002*Math.sin(Math.abs(t)*7))*a;
      upper(i,x,top,lipHeight,z+.001,.005*a);
      philtrum(i,x,top+lipHeight,.016*a,z+.001,0,-.013-pout*a);
      chinBand(i,x,bottom-.008*a-.016*a,.016*a,.090-.020*jaw/.039,0,z-.089+.020*jaw/.039);
      lower(i,x,bottom-.008*a,.008*a,z+.001,.006*a);
    }
    for(let i=0;i<vertices.count;i++){
      const x=rest[i*3],y=rest[i*3+1],z=rest[i*3+2];
      const chin=smooth((-y-.06)/.09)*smooth((z+.08)/.14);
      const lift=cheek*Math.exp(-(((Math.abs(x)-.075)**2+(y+.043)**2)/.0015))*smooth(z/.07);
      vertices.setXYZ(i,x,y-jaw*.38*chin+.006*lift,z+.006*lift-.004*chin*jaw/.039);
    }
    vertices.needsUpdate=true;face.computeVertexNormals();
  }
  for(const side of [-1,1]){
    ell(head,.019*side,-.048,.159,.007,.003,.004,m.ear,'alar crease');
    tube(head,[[side*.154,.017,.024],[side*.173,.006,.023],[side*.164,-.024,.027]],.005,m.skinLight,'ear fold');
    tube(head,[[side*.131,.103,.08],[side*.144,.06,.052],[side*.15,.021,.029]],.015,m.hair,'sideburn');
    tube(torso,[[side*.08,.868,.103],[side*.082,1.04,.101],[side*.104,1.297,.102]],.003,m.jacketSeam,'front binding');
    tube(torso,[[0,1.31,-.104],[side*.092,1.31,-.1],[side*.17,1.305,-.072]],.002,m.jacketSeam,'back yoke');
  }
  for(const child of torso.children){
    const side=Math.sign(child.position.x);
    if(['jacket pocket','pocket welt'].includes(child.name)){
      child.rotation.y=side*.57;
      child.position.z=child.name==='pocket welt'?.097:.086;
    }
    if(child.name==='wooden jacket button')child.position.z=.103;
  }
  for(const {ankle} of legs){
    ell(ankle,0,-.038,.142,.06,.031,.039,m.lace,'reinforced toe');
    tube(ankle,[[-.067,-.042,.058],[0,-.043,.18],[.067,-.042,.058]],.004,m.jacketSeam,'toe piping');
  }
  for(const arm of arms){
    const {wrist,side,elbow}=arm;
    wrist.getObjectByName('hand').scale.set(.045,.047,.027);
    const thumb=wrist.getObjectByName('thumb');
    thumb.position.set(-side*.039,-.055,.019);thumb.scale.set(.016,.033,.016);
    thumb.rotation.z=-side*.56;
    arm.digits=[.059,.064,.059,.047].map((length,i)=>{
      const finger=joint(wrist,side*(i-1.5)*.021,-.074,.009,['index','middle','ring','little'][i]);
      ell(finger,0,-length*.38,0,.0108,length*.62,.012,m.skin,'finger',10,8);
      return finger;
    });
    arm.socket=joint(wrist,0,-.097,.04,'grip');
    ell(elbow,side*.052,-.207,.011,.007,.008,.008,m.button,'cuff fastening');
  }
  const pupils=eyes.map(eye=>{
    const iris=joint(eye,0,0,0,'gaze');
    for(const id of ['iris','pupil','catchlight'])iris.add(eye.getObjectByName(id));
    // Bed the iris in the sclera even at the gaze limits.
    eye.getObjectByName('eye white').scale.z=.017;
    iris.getObjectByName('iris').position.z=.014;
    iris.getObjectByName('pupil').position.z=.019;
    iris.getObjectByName('catchlight').position.z=.021;
    tube(eye,[[-.04,0,.004],[-.021,.018,.012],[0,.022,.014],[.021,.018,.012],[.04,0,.004]],.003,m.brow,'lash line');
    return iris;
  });
  function setExpression(name,frame=0,cues=[],controls={}){
    const value=(key,defaultValue=0)=>clamp(controls[key]??defaultValue,-1,1);
    const shape=articulation(frame,cues);
    for(const [i,key,max] of [[0,'jaw',.039],[1,'width',.051],[2,'round',.013]]){
      if(key in controls)shape[i]=clamp(value(key),i===1?.31:0)*max;
    }
    shape[3]=Math.min(shape[0],shape[3]);shape[4]=Math.min(shape[0]-shape[3],shape[4]);
    rig.setExpression(name);
    mouth(shape,.014*value('corners',({happy:.93,neutral:.18,curious:.4,concerned:-.52})[name]),
      value('cheek',name==='happy'?1:0));
    const blink=clamp(value('blink',1-smooth(Math.abs(frame%108-82)/3)));
    eyes.forEach((eye,i)=>{
      eye.scale.y*=1-.96*blink;
      pupils[i].position.set(value('gazeX')*.014,value('gazeY')*.005,-.002*value('gazeX')**2);
      brows[i].brow.position.y+=value('brow')*.012;
    });
    return name;
  }
  function setPose(name){
    rig.setPose(name);
    head.position.y=1.57;
    for(const a of arms)a.digits.forEach((d,i)=>d.rotation.x=name==='point'&&a.side===1&&i>0?-1.48:-.08);
    return name;
  }
  // Solve the sagittal two-link triangle for an ankle in hip space.
  function plant({hip,knee,ankle},down,forward){
    const a=.366,b=.403,d=Math.hypot(down,forward);
    const bend=Math.acos(clamp((d*d-a*a-b*b)/(2*a*b),-1,1));
    const thigh=-Math.atan2(forward,down)-Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend));
    hip.rotation.set(thigh,0,0);knee.rotation.x=bend;ankle.rotation.x=-thigh-bend;
  }
  // Two steps around a fixed center. Solve each ankle in torso-local
  // coordinates and compensate parent rotations so the stance sole stays flat.
  function pivot(t){
    const yaw=Math.PI*.5*smooth(t/1.2);
    torso.rotation.y=yaw;
    torso.position.y=-.021;
    for(const leg of legs){
      const {hip,knee,ankle,side}=leg;
      const progress=smooth((t-(side===1?0:.6))/.6);
      const angle=Math.PI*.5*progress-yaw;
      const x=side*.103*Math.cos(angle)-hip.position.x;
      const z=-side*.103*Math.sin(angle);
      const down=.772+torso.position.y-.065*Math.sin(Math.PI*progress);
      plant(leg,Math.hypot(x,down),z);
      hip.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0,0,1),Math.atan2(x,down)));
      ankle.quaternion.copy(hip.quaternion).multiply(knee.quaternion).invert()
        .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),angle));
    }
  }
  function sample(frame,options={}){
    const {action='idle',expression='neutral',cues=[]}=options;
    if(!actions.includes(action)||Object.values(options).some(v=>typeof v==='number'&&!Number.isFinite(v)))
      throw new RangeError('Invalid performance control');
    setExpression(expression,frame,cues,options);
    const gesture=['wave','think','point'].includes(action);
    setPose(gesture?action:'idle');
    const t=frame/30,beat=smooth(t/.65),breath=Math.sin(t*1.94);
    head.position.y+=breath*.003;
    head.rotation.y+=clamp(options.turn??0,-1,1)*.92;
    head.rotation.x+=breath*.014;
    for(const arm of arms)arm.shoulder.rotation.z+=arm.side*.008*breath;
    if(gesture){
      const {shoulder,elbow,wrist,digits}=arms[1];
      for(const [node,x,z] of [[shoulder,.03,.12],[elbow,-.07,0],[wrist,0,0],[head,0,0]]){
        node.rotation.x=x+(node.rotation.x-x)*beat;
        node.rotation.z=z+(node.rotation.z-z)*beat;
        if(node!==head)node.rotation.y*=beat;
      }
      for(const d of digits)d.rotation.x*=beat;
      if(action==='wave'){
        wrist.rotation.z+=.42*Math.sin(10*t)*beat;
        elbow.rotation.z+=.14*Math.sin(10*t-.7)*beat;
      }
    }
    if(action==='turn')pivot(t);
    if(action==='walk'){
      const phase=t*1.1;
      torso.position.z=.64*phase;
      torso.position.y=-.031+.009*Math.sin(4*Math.PI*phase);
      for(const leg of legs){
        const u=(phase+(leg.side===1?.5:0))%1;
        const swing=clamp((u-.5)*2);
        plant(leg,.772+torso.position.y-.065*Math.sin(Math.PI*swing)**2,.16-.64*u+.64*smooth(swing));
      }
      for(const a of arms)a.shoulder.rotation.x+=a.side*.23*Math.cos(2*Math.PI*phase);
    }
    if(['sit','stand','pickup'].includes(action)){
      const f=action==='sit'?beat:action==='stand'?1-beat:smooth(t/.7)-smooth((t-.85)/.72);
      torso.position.y=-(action==='pickup'?.20:.366)*f;
      torso.position.z=-(action==='pickup'?.08:.366)*f;
      for(const leg of legs)plant(leg,.769+torso.position.y,-torso.position.z);
    }
    if(action==='lift'){
      const raise=smooth((t-.85)/.9);
      const bend=beat-raise;
      torso.position.y=-.24*bend;
      torso.position.z=-.10*bend;
      for(const leg of legs)plant(leg,.769+torso.position.y,-torso.position.z);
      for(const {shoulder,elbow,wrist,side} of arms){
        shoulder.rotation.set(.03-.95*beat+.56*raise,0,side*.12*(1-beat));
        elbow.rotation.x=-.07-1.28*raise;
        wrist.rotation.y=side*beat*1.45;
      }
      head.rotation.x+=.26*bend;
    }
    if(['reach','pickup','hold'].includes(action)){
      const {shoulder,elbow,digits}=arms[1];
      const lift=action==='pickup'?smooth((t-.85)/.72):action==='hold'?beat:0;
      shoulder.rotation.x=-beat*.93+lift*.54;
      elbow.rotation.x=-.07-lift*1.45;
      for(const d of digits)d.rotation.x=-.08-1.42*(action==='pickup'?smooth((t-.7)/.15):lift);
      head.rotation.x+=.26*(beat-lift);
    }
    group.updateMatrixWorld(true);
    return group;
  }
  // Blend rotations in local joint space while keeping the current global
  // speech clock. The outgoing pose is resampled on every random seek.
  const nodes=[torso,head,...arms.flatMap(a=>[a.shoulder,a.elbow,a.wrist,...a.digits]),
    ...legs.flatMap(l=>[l.hip,l.knee,l.ankle])];
  function seek(frame,options={}){
    const {transition}=options;
    if(!transition)return sample(frame,options);
    const {from,start,end}=transition;
    if(!actions.includes(from)||!Number.isSafeInteger(start)||start<0||
       !Number.isSafeInteger(end)||end<=start)throw new RangeError('Invalid transition');
    if(frame>=end)return sample(frame,options);
    sample(frame,{...options,action:from});
    if(frame<=start)return group;
    const before=nodes.map(n=>[n.position.clone(),n.quaternion.clone()]);
    sample(frame,options);
    const weight=1-smooth((frame-start)/(end-start));
    nodes.forEach((n,i)=>{
      n.position.lerp(before[i][0],weight);
      n.quaternion.slerp(before[i][1],weight);
    });
    group.updateMatrixWorld(true);
    return group;
  }
  setPose(group.userData.pose);setExpression(group.userData.expression);
  return {group,identity,geometryRevision,seek,setPose,setExpression,joints:{arms,legs,head,torso}};
}
