import {sampleCamera} from './world/camera.mjs';
import * as THREE from './vendor/three.module.min.js';
import {createApartment, WORLD_IDENTITY} from './world/apartment.mjs';
import {createZeroCharacter, ZERO_IDENTITY} from './character/zero.mjs';
import {createNeighborhood, NEIGHBORHOOD_IDENTITY} from './world/neighborhood.mjs';
import {createSupportingCharacter, SUPPORTING_POSES, SUPPORTING_EXPRESSIONS} from './character/supporting.mjs';

// Authored camera references are immutable; the viewer only previews different views.
const references=Object.freeze({
  room:{title:'نمای اتاق',description:'آپارتمان ساده، صندوق، کلید و درِ باز؛ همه از هندسهٔ واقعی ساخته شده‌اند.',world:true,position:[7.0,5.5,8.0],target:[0,1.05,-.65],fov:38,wide:true},
  cinematic:{title:'نمای سینمایی',description:'صفر، فضای شروع داستان، صندوق و آستانهٔ دنیای بیرون.',world:true,position:[3.35,1.96,4.55],target:[.15,1.05,.65],fov:34},
  front:{title:'شخصیت · روبه‌رو',description:'قد، تناسبات و رنگ‌بندی ثابت مدل از روبه‌رو.',world:false,position:[0,1.05,4.0],target:[0,.94,0],fov:33},
  'three-quarter':{title:'شخصیت · سه‌رخ',description:'مرجع حجم چهره، فرم مو و لایه‌های لباس.',world:false,position:[2.45,1.20,3.55],target:[0,.98,0],fov:33},
  profile:{title:'شخصیت · نیم‌رخ',description:'مرجع نیم‌رخ، حجم بینی، گوش و فرم پشت سر.',world:false,position:[4.1,1.14,0],target:[0,.94,0],fov:33},
  back:{title:'شخصیت · پشت',description:'پیوستگی مدل مو و لباس در نمای پشت.',world:false,position:[0,1.14,-4.1],target:[0,.94,0],fov:33},
  key:{title:'جزئیات · کلید',description:'کلید برنجی روی صندوق چوبی؛ یک شیء ثابت و قابل ردیابی.',world:true,position:[-.86,1.38,.06],target:[-1.95,.57,-1.47],fov:34},
  door:{title:'جزئیات · درگاه',description:'درِ سبزآبی با آستانه و نمای کوچهٔ خیالی.',world:true,position:[2.9,1.78,1.50],target:[1.65,1.26,-2.14],fov:34},
  face:{title:'نمای نزدیک چهره',description:'برای بررسی حرکت لب‌ها، توالی آزمایشی را انتخاب کنید و فریم را تغییر دهید.',position:[0,1.56,1.35],target:[0,1.56,0],fov:32},
  avatar:{title:'تصویر پروفایل',description:'پرترهٔ مستقیم از مدل سه‌بعدی ثابت؛ خروجی مربعی بدون رابط.',world:false,position:[0,1.52,2.45],target:[0,1.48,0],fov:26,avatar:true},
  neighborhood:{title:'مرجع توسعهٔ محله',description:'محلهٔ خیالی برای توسعهٔ آینده؛ شخصیت‌ها فقط مرجع مقیاس هستند. این مکان هنوز وارد داستان نشده است.',future:true,neighborhood:true,position:[15,10.8,17],target:[0,1.15,-.6],fov:40,wide:true},
  'neighborhood-cinematic':{title:'مرجع توسعهٔ کوچه',description:'کوچه، خانه‌ها و چای‌خانهٔ خیالی؛ نمای آزمایشی آینده، نه رخداد قسمت اول.',future:true,neighborhood:true,position:[5.2,3.5,8.6],target:[1.2,1.25,-.6],fov:48},
  mina:{title:'مینا · مرجع شخصیت آینده',description:'شخصیت خیالی رزروشده برای فصل‌های بعد؛ هنوز در داستان حاضر نیست.',future:true,character:'mina',position:[1.45,1.05,3.9],target:[0,.84,0],fov:33},
  farhad:{title:'فرهاد · مرجع شخصیت آینده',description:'شخصیت خیالی رزروشده برای فصل‌های بعد؛ هنوز در داستان حاضر نیست.',future:true,character:'farhad',position:[1.45,1.12,3.9],target:[0,.90,0],fov:33},
});
const q=new URLSearchParams(location.search);
let current=Object.hasOwn(references,q.get('view'))?q.get('view'):'room';
const viewport=document.getElementById('viewport'), loading=document.getElementById('loading');
// State is read from the same immutable repository revision, with no writes or audience metrics.
async function readReferenceFile(path){
  const response=await fetch(new URL(path,import.meta.url),{cache:'no-store'});
  if(!response.ok)throw new Error('Reference source unavailable');
  return response.json();
}
const faNumber=(n)=>new Intl.NumberFormat('fa-IR',{useGrouping:false}).format(n);
try {
  const [index,state]=await Promise.all([readReferenceFile('../brand/reference-index.json'),readReferenceFile('../state/world.json')]);
  if(index.schemaVersion!==1||state.schemaVersion!==1||state.fictional!==true||index.referenceRevision!==ZERO_IDENTITY.revision||index.variable?.episode!==state.episode||state.episode!==1||state.world?.location!=='apartment'||state.world?.action!=='arrived'||index.worldModel!=='web/world/apartment.mjs')throw new Error('Reference state mismatch or unsupported scene');
  document.getElementById('episode-label').textContent=`قسمت ${faNumber(state.episode)} · قبل از انتشار`;
  document.getElementById('stage-episode').textContent=`مرجع قسمت ${faNumber(state.episode)} · اتاق شمارهٔ ۱`;
  document.body.dataset.episode=String(state.episode);
} catch(error){
  loading.textContent='مرجع سه‌بعدی با وضعیت فعلی داستان سازگار نیست یا فایل مرجع در دسترس نیست. ابتدا صحنه و نسخهٔ مرجع را به‌روز کنید.';
  document.body.dataset.ready='false';document.body.dataset.referenceError='true';
  document.querySelectorAll('button[data-view],select,#zoom,#reset,#capture').forEach(e=>e.disabled=true);
  throw error;
}
if(q.get('capture')==='1')document.body.classList.add('capture-only');
let renderer;
try {renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});} catch(error) {
  loading.textContent='نمایش سه‌بعدی در این مرورگر در دسترس نیست. لطفاً نمایش گرافیکی سه‌بعدی مرورگر را فعال کنید.';
  throw error;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,1.8));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.13;
renderer.domElement.setAttribute('aria-label','رندر سه‌بعدی شخصیت و محیط نفر صفر');
viewport.appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#19363a');
const camera=new THREE.PerspectiveCamera(36,1,.05,60);
const hemi=new THREE.HemisphereLight('#fff0ce','#3f6b6e',2.25);scene.add(hemi);
const sun=new THREE.DirectionalLight('#fff0d4',2.75);sun.position.set(-4,7,5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.1,far:25});sun.shadow.normalBias=.023;sun.shadow.bias=-.0002;scene.add(sun);
const fill=new THREE.DirectionalLight('#9dced2',1.30);fill.position.set(6,3,-4);scene.add(fill);
const rim=new THREE.DirectionalLight('#f0b86a',1.55);rim.position.set(-5,3,-6);scene.add(rim);
const apartment=createApartment(THREE);scene.add(apartment.group);
const zero=createZeroCharacter(THREE,{performance:true,pose:'idle',expression:'neutral'});scene.add(zero.group);
const neighborhood=createNeighborhood(THREE);scene.add(neighborhood.group);
const cast={mina:createSupportingCharacter(THREE,'mina'),farhad:createSupportingCharacter(THREE,'farhad')};
for(const person of Object.values(cast))scene.add(person.group);
const activeCharacter=()=>cast[references[current].character]??zero;
const poseSelect=document.getElementById('pose'),expressionSelect=document.getElementById('expression');
const frame=document.querySelector('#frame'), mouth=document.querySelector('#viseme'), dolly=document.querySelector('#dolly');
// Isolated grip study. The canonical key always stays on the trunk.
const grip=apartment.key.clone();
grip.position.set(-.031,.045,.009);
grip.rotation.set(Math.PI/2,0,0);
zero.joints.arms[1].socket.add(grip);
// Freeze the pre-contact transform so scrubbing backwards never depends on history.
zero.seek(26,{action:'pickup'});
const waiting=grip.clone();
zero.group.add(waiting);
grip.matrixWorld.decompose(waiting.position,waiting.quaternion,waiting.scale);
waiting.visible=false;
// Generic rehearsal prop, never added to the apartment or episode state.
const parcel=new THREE.Group();
for(const [w,h,d,y,color] of [[.35,.20,.21,0,0x985732],[.36,.026,.22,.11,0xdfa457],[.038,.226,.224,.012,0x30716b]]){
  const piece=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color}));
  piece.position.y=y;piece.castShadow=true;parcel.add(piece);
}
zero.group.add(parcel);
zero.seek(25,{action:'lift'});
alignParcel();
function alignParcel(){
  const {wrist}=zero.joints.arms[1];
  parcel.position.set(0,-.055,0).applyMatrix4(wrist.matrixWorld);
  zero.group.worldToLocal(parcel.position);
  parcel.position.x=0;
}
const contact=parcel.position.clone();
function studioStand(x,z,height,width,depth){
  const stand=new THREE.Group();
  const timber=new THREE.MeshStandardMaterial({color:0x71472e});
  function plank(w,h,d,x,y,z){
    const piece=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),timber);
    piece.position.set(x,y,z);piece.receiveShadow=true;piece.castShadow=true;stand.add(piece);
  }
  plank(width,.04,depth,0,height-.02,0);
  for(const a of [-1,1])for(const b of [-1,1])
    plank(.036,height-.04,.036,a*(width/2-.035),(height-.04)/2,b*(depth/2-.035));
  stand.position.set(x,0,z);zero.group.add(stand);return stand;
}
const seat=studioStand(0,-.394,.409,.47,.36);
const bench=studioStand(0,contact.z,contact.y-.1,.5,.28);
const sequence=['MBP','A','I','O','U','FV','E','L'].map((viseme,i)=>({viseme,start:6+i*13,end:19+i*13}));
function perform(){
  const time=Number(frame.value);
  document.querySelector('#tick').value=faNumber(time);
  if(activeCharacter()!==zero)return;
  const cues=mouth.value==='sequence'?sequence:mouth.value?[{start:0,end:130,viseme:mouth.value}]:[];
  waiting.visible=!references[current].world&&!references[current].future&&poseSelect.value==='pickup'&&time<26;
  grip.visible=!references[current].world&&!references[current].future&&
    (poseSelect.value==='hold'||(poseSelect.value==='pickup'&&time>=26));
  zero.seek(time,{action:poseSelect.value,expression:expressionSelect.value,cues});
  seat.visible=['sit','stand'].includes(poseSelect.value)&&!references[current].world&&!references[current].future;
  parcel.visible=poseSelect.value==='lift'&&!references[current].world&&!references[current].future;
  bench.visible=parcel.visible;
  if(parcel.visible){
    if(time<25)parcel.position.copy(contact);
    else alignParcel();
  }
}
for(const input of [frame,mouth,dolly])input.addEventListener('input',()=>{perform();schedule();});
function updateReferenceControls(ref){
  const supported=ref.character?SUPPORTING_POSES:[...ZERO_IDENTITY.poses,'sit','stand','reach','hold','pickup','turn','lift'], expressions=ref.character?SUPPORTING_EXPRESSIONS:ZERO_IDENTITY.expressions;
  for(const opt of poseSelect.options)opt.disabled=!supported.includes(opt.value);
  for(const opt of expressionSelect.options)opt.disabled=!expressions.includes(opt.value);
  if(!supported.includes(poseSelect.value))poseSelect.value='idle';if(!expressions.includes(expressionSelect.value))expressionSelect.value='neutral';
  document.querySelector('#performance').disabled=!!ref.character;
  frame.value='0';mouth.value='';dolly.checked=false;dolly.disabled=current!=='cinematic';
  if(ref.character){activeCharacter().setPose(poseSelect.value);activeCharacter().setExpression(expressionSelect.value);}
  perform();
}
const presentation=new THREE.Group();presentation.name='character reference staging';scene.add(presentation);
const floorMaterial=new THREE.MeshStandardMaterial({color:'#204447',roughness:.96});
const ground=new THREE.Mesh(new THREE.CircleGeometry(6.8,96),floorMaterial);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;ground.position.y=-.028;presentation.add(ground);
const plinth=new THREE.Mesh(new THREE.CylinderGeometry(.76,.80,.08,64),new THREE.MeshStandardMaterial({color:'#2b4d4a',metalness:.1,roughness:.8}));plinth.position.y=-.045;plinth.receiveShadow=true;presentation.add(plinth);
const ringMat=new THREE.MeshStandardMaterial({color:'#dca15b',metalness:.30,roughness:.49,emissive:'#5b3315',emissiveIntensity:.3});
const floorRing=new THREE.Mesh(new THREE.TorusGeometry(.90,.012,8,96),ringMat);floorRing.rotation.x=-Math.PI/2;floorRing.position.y=-.01;presentation.add(floorRing);
// An unobtrusive avatar halo is real geometry, deliberately aligned with the camera.
const halo=new THREE.Group();halo.name='avatar halo';
const haloOuter=new THREE.Mesh(new THREE.TorusGeometry(.59,.023,12,100),ringMat);haloOuter.position.set(0,1.45,-.55);halo.add(haloOuter);
const haloInner=new THREE.Mesh(new THREE.TorusGeometry(.55,.006,8,80),new THREE.MeshStandardMaterial({color:'#9c7245',roughness:.8,metalness:.1}));haloInner.position.copy(haloOuter.position);halo.add(haloInner);
presentation.add(halo);
const dials={zoom:1,yaw:0,pitch:0};
let dragging=null, pending=false;
const target=new THREE.Vector3();const relative=new THREE.Vector3();
function applyCamera(width,height){const ref=current==='front'&&grip.visible&&q.get('detail')==='grip'
    ? {position:[.48,1.4,1.3],target:[.24,1.18,.39],fov:32}
    :dolly.checked?sampleCamera("opening",Number(frame.value),120):references[current];target.fromArray(ref.target);relative.fromArray(ref.position).sub(target);
  const spherical=new THREE.Spherical().setFromVector3(relative);spherical.theta+=dials.yaw;spherical.phi=THREE.MathUtils.clamp(spherical.phi+dials.pitch,.18,Math.PI-.40);
  const aspect=width/height;
  // Fit the broad physical room inside narrow phone references without clipping the cutaway.
  const fit=ref.wide?Math.max(1,Math.pow(1.35/Math.max(.3,aspect),.83)):1;
  spherical.radius=spherical.radius*fit/dials.zoom;camera.position.copy(target).add(new THREE.Vector3().setFromSpherical(spherical));camera.fov=ref.fov;camera.aspect=aspect;camera.updateProjectionMatrix();camera.lookAt(target);
}
function render(){const w=Math.max(1,viewport.clientWidth),h=Math.max(1,viewport.clientHeight);renderer.setSize(w,h,false);applyCamera(w,h);renderer.render(scene,camera);
  const {calls,triangles}=renderer.info.render;
  viewport.dataset.calls=calls;viewport.dataset.triangles=triangles;
  pending=false;}
function schedule(){if(!pending){pending=true;requestAnimationFrame(render);}}
function setView(v,update=true){if(!Object.hasOwn(references,v))return;current=v;const ref=references[v];dials.zoom=1;dials.yaw=0;dials.pitch=0;
  apartment.group.visible=!!ref.world;neighborhood.group.visible=!!ref.neighborhood;presentation.visible=!ref.world&&!ref.neighborhood;halo.visible=!!ref.avatar;ground.visible=!ref.avatar;plinth.visible=!ref.avatar;floorRing.visible=!ref.avatar;
  scene.background.set(ref.neighborhood?'#264444':ref.world?'#19383b':'#16383a');
  const shadowSpan=ref.neighborhood?13:8;Object.assign(sun.shadow.camera,{left:-shadowSpan,right:shadowSpan,top:shadowSpan,bottom:-shadowSpan});sun.shadow.camera.updateProjectionMatrix();
  zero.group.visible=!ref.character;
  if(ref.world)zero.group.position.fromArray(WORLD_IDENTITY.objects.character);else if(ref.neighborhood)zero.group.position.fromArray(NEIGHBORHOOD_IDENTITY.scaleCharacter);else zero.group.position.set(0,0,0);
  zero.group.rotation.y=ref.world?-.10:ref.neighborhood ? .22 : 0;
  for(const [id,person] of Object.entries(cast)){
    person.group.visible=!!ref.neighborhood||ref.character===id;
    if(ref.neighborhood){person.group.position.fromArray(id==='mina'?[3.20,.17,-.66]:[-4.8,.155,3.84]);person.group.rotation.y=id==='mina'?-.5:.45;person.setPose('idle');person.setExpression('neutral');}else{person.group.position.set(0,0,0);person.group.rotation.y=0;}
  }
  if(update){document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===v)));document.getElementById('view-title').textContent=ref.title;document.getElementById('view-desc').textContent=ref.description;document.getElementById('zoom').value='1';document.getElementById('export-format').textContent=ref.avatar?'۱۰۸۰ × ۱۰۸۰ پیکسل · تصویر پروفایل':'۱۰۸۰ × ۱۹۲۰ پیکسل · تصویر مرجع';
    const banner=document.getElementById('future-banner');banner.hidden=!ref.future;banner.textContent=ref.neighborhood?'مرجع توسعهٔ محله · هنوز وارد داستان نشده':'مرجع شخصیت آینده · هنوز وارد داستان نشده';
    document.getElementById('stage-episode').textContent=ref.future?'مرجع توسعهٔ آینده · غیرروایی':`مرجع قسمت ${faNumber(Number(document.body.dataset.episode))} · اتاق شمارهٔ ۱`;
    poseSelect.value='idle';expressionSelect.value='neutral';updateReferenceControls(ref);
  }
  document.body.dataset.view=v;document.body.dataset.futureReference=String(!!ref.future);schedule();
}
// All changes are local reference-display controls. Story state is never modified.
for(const id of ['views','future-views'])document.getElementById(id).addEventListener('click',e=>{const btn=e.target.closest('button[data-view]');if(btn)setView(btn.dataset.view);});
document.getElementById('pose').addEventListener('change',e=>{frame.value='30';activeCharacter()===zero?perform():activeCharacter().setPose(e.target.value);schedule();});
document.getElementById('expression').addEventListener('change',e=>{activeCharacter()===zero?perform():activeCharacter().setExpression(e.target.value);schedule();});
document.getElementById('zoom').addEventListener('input',e=>{dials.zoom=Number(e.target.value);schedule();});
document.getElementById('reset').addEventListener('click',()=>setView(current));
renderer.domElement.addEventListener('pointerdown',e=>{dragging={x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId);});
renderer.domElement.addEventListener('pointermove',e=>{if(!dragging)return;dials.yaw-=(e.clientX-dragging.x)*.006;dials.pitch=THREE.MathUtils.clamp(dials.pitch+(e.clientY-dragging.y)*.006,-.9,.9);dragging={x:e.clientX,y:e.clientY};schedule();});
renderer.domElement.addEventListener('pointerup',()=>dragging=null);renderer.domElement.addEventListener('pointercancel',()=>dragging=null);
function renderStill(){const ref=references[current],width=1080,height=ref.avatar?1080:1920;renderer.setPixelRatio(1);renderer.setSize(width,height,false);applyCamera(width,height);renderer.render(scene,camera);const url=renderer.domElement.toDataURL('image/png');renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8));render();return url;}
document.getElementById('capture').addEventListener('click',()=>{const btn=document.getElementById('capture');btn.disabled=true;try{const a=document.createElement('a');a.download=`nafar-sefr-${references[current].future?'reserved-':''}${current}-reference.png`;a.href=renderStill();a.click();}finally{btn.disabled=false;}});
new ResizeObserver(schedule).observe(viewport);setView(current);
if(q.has('pose')&&Array.from(poseSelect.options).some(o=>o.value===q.get('pose')&&!o.disabled)){poseSelect.value=q.get('pose');if(activeCharacter()!==zero)activeCharacter().setPose(q.get('pose'));}
if(q.has('expression')&&Array.from(expressionSelect.options).some(o=>o.value===q.get('expression')&&!o.disabled)){expressionSelect.value=q.get('expression');if(activeCharacter()!==zero)activeCharacter().setExpression(q.get('expression'));}
if(!references[current].character){
  if(q.has('frame'))frame.value=q.get('frame');
  if(Array.from(mouth.options).some(o=>o.value===q.get('viseme')))mouth.value=q.get('viseme');
  perform();
}
render();loading.hidden=true;document.getElementById('capture').disabled=false;document.body.dataset.ready='true';
