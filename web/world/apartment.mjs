/** Original procedural room geometry. Units: fictional meters; front +Z, up +Y. */
export const WORLD_IDENTITY = Object.freeze({
  id:'zero-apartment-001', revision:1, roomWidth:5.8,roomDepth:4.6,wallHeight:3.1,
  palette:{plaster:'#d8bd96',teal:'#205c62',wood:'#84502f',stone:'#aaa38e',rug:'#994634',brass:'#e8b057'},
  objects: {trunk:[-1.95,0.18,-1.47],key:[-1.95,0.68,-1.47],door:[1.65,0,-2.14],rug:[0,0.02,0.15],character:[0.15,0.063,0.65]},
});
export function createApartment(T) {
  const g=new T.Group(); g.name='zero-apartment-001';
  const color=WORLD_IDENTITY.palette;
  const mat=(c,rough=0.86,metal=0)=>new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});
  const plaster=mat(color.plaster), teal=mat(color.teal), wood=mat(color.wood), darkWood=mat('#573820'), brass=mat(color.brass,.34,.58), floor=mat(color.stone), seam=mat('#827c70'), dark=mat('#2a3432'), cream=mat('#efe0b7'), blue=mat('#2d5961'), red=mat(color.rug), navy=mat('#243f49'), ochre=mat('#d1a05c'), brick=mat('#c48a63'), sand=mat('#c4a982'), leaf=mat('#57845a'), leaf2=mat('#72915b');
  function box(w,h,d,x,y,z,m,parent=g,name=''){let mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;mesh.name=name;parent.add(mesh);return mesh;}
  function cylinder(rt,rb,h,x,y,z,m,parent=g,sides=12){let o=new T.Mesh(new T.CylinderGeometry(rt,rb,h,sides),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
  function sphere(r,x,y,z,m,parent=g,segments=12,rings=8){let o=new T.Mesh(new T.SphereGeometry(r,segments,rings),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
  // Raised cutaway slab and simple matte stone tiles.
  box(6.08,.24,4.92,0,-.12,0,dark, g,'cutaway base');
  for(let ix=0;ix<12;ix++)for(let iz=0;iz<9;iz++) {
    const variant = new T.MeshStandardMaterial({color: new T.Color(color.stone).multiplyScalar(.92+((ix*7+iz*11)%5)*.021),roughness:.94});
    box(.477,.045,.507,-2.65+ix*.482,.017,-2.05+iz*.514,variant).castShadow=false;
  }
  // Back wall split for a real walk-through doorway; left wall split for window.
  box(4.05,3.10,.17,-.87,1.55,-2.30,plaster,g,'back wall');
  box(.84,3.10,.17,2.50,1.55,-2.30,plaster,g,'right back');
  box(1.02,.65,.17,1.67,2.775,-2.30,plaster,g,'door header');
  box(.17,1.05,4.6,-2.9,.525,0,plaster,g,'sill wall');
  box(.17,1.45,.65,-2.9,1.78,-1.975,plaster,g,'window left pier');
  box(.17,1.45,2.43,-2.9,1.78,1.085,plaster,g,'window right pier');
  box(.17,.61,4.6,-2.9,2.795,0,plaster,g,'window lintel');
  // Window frame with open glass recess plus geometric wooden panes.
  const wi=new T.Group();wi.position.set(-2.78,1.79,-.98);g.add(wi);wi.name='window';
  for(const z of [-.78,.78])box(.15,1.48,.10,0,0,z,teal,wi);
  for(const y of [-.74,.74,0])box(.15,.10,1.65,0,y,0,teal,wi);
  box(.12,1.48,.074,0,0,0,teal,wi);
  box(.28,.11,1.77,.04,-.77,0,cream,wi);
  // Door and open leaf on real hinge, not an image texture.
  const door=new T.Group();door.position.set(1.67,0,-2.17);door.name='open door';g.add(door);
  for(const x of [-.54,.54])box(.13,2.46,.21,x,1.23,0,teal,door);
  box(1.21,.13,.21,0,2.48,0,teal,door);
  box(1.18,.055,.29,0,.03,.02,wood,door);
  const hinge=new T.Group();hinge.position.set(.475,.025,.095);hinge.rotation.y=1.26;door.add(hinge);
  box(.95,2.34,.075,-.47,1.18,0,teal,hinge);
  for(let y of [.5,1.62])box(.75,.77,.037,-.47,y,.057,blue,hinge);
  for(let y of [.5,1.62])box(.66,.68,.045,-.47,y,.08,teal,hinge);
  sphere(.052,-.84,1.13,.115,brass,hinge);sphere(.038,-.84,1.13,-.07,brass,hinge);
  // Tiny threshold and a quiet fictional lane, just through the doorway.
  box(2.5,.1,2.65,1.62,-.045,-3.68,sand,g,'lane landing');
  for(let i=0;i<5;i++) {
    box(.46,.025,2.43,.68+i*.46,.018,-3.65,stoneShade(i),g);
  }
  function stoneShade(i){return mat(['#c2af91','#baaa8c','#d0b998','#baa78d','#ccb796'][i]);}
  box(2.5,2.2,.11,1.62,1.1,-4.95,brick,g,'distant lane masonry');
  const laneWindow = new T.Group();laneWindow.position.set(1.05,1.55,-4.85);g.add(laneWindow);
  box(.7,.82,.055,0,0,0,darkWood,laneWindow);box(.6,.72,.07,0,0,.035,blue,laneWindow);
  box(.035,.75,.09,0,0,.08,wood,laneWindow);box(.63,.04,.09,0,0,.08,wood,laneWindow);
  // The trunk is an original stylized object, key laid across its lid.
  const trunk=new T.Group();trunk.position.set(-1.95,0,-1.47);trunk.name='wooden trunk';g.add(trunk);
  box(1.02,.52,.62,0,.29,0,wood,trunk);box(1.08,.095,.69,0,.59,0,darkWood,trunk);
  for(let x of [-.39,.39]){box(.095,.58,.035,x,.30,.327,darkWood,trunk);box(.09,.034,.67,x,.655,0,brass,trunk);}
  box(.18,.18,.047,0,.48,.344,brass,trunk);box(.045,.065,.016,0,.47,.374,dark,trunk);
  for(let x of [-.43,.43])for(let z of [-.24,.24])box(.12,.08,.12,x,.045,z,darkWood,trunk);
  const key=new T.Group();key.name='brass key';key.position.set(-.03,.674,.02);key.rotation.y=-.3;trunk.add(key);
  const loop=new T.Mesh(new T.TorusGeometry(.076,.021,10,18),brass);loop.rotation.x=-Math.PI/2;loop.position.x=-.10;key.add(loop);
  box(.23,.042,.034,.075,0,0,brass,key);box(.045,.04,.075,.16,0,.025,brass,key);box(.038,.037,.048,.095,0,.016,brass,key);
  // A deliberately simple handwoven-inspired geometric rug, all physical meshes.
  const rug=new T.Group();rug.position.set(-.12,.045,.30);rug.name='geometric rug';g.add(rug);
  box(2.12,.009,2.81,0,0,0,red,rug);
  box(1.95,.003,2.62,0,.0055,0,navy,rug);box(1.74,.003,2.40,0,.008,0,red,rug);
  const diamond=(cx,cz,size,material,depth=0)=>{let o=box(size,.002,size,cx,.011+depth,cz,material,rug);o.rotation.y=Math.PI/4;};
  for(let iz=-2;iz<=2;iz++){diamond(0,iz*.43,.33,ochre);diamond(0,iz*.43,.19,navy,.002);}
  for(let side of [-1,1])for(let iz=-4;iz<=4;iz++) {diamond(side*.74,iz*.25,.105,cream);}
  for(let side of [-1,1])for(let ix=-9;ix<=9;ix++){box(.035,.004,.15,ix*.105,.002,side*1.46,cream,rug);}
  // Quiet, recognizably domestic details: a shelf, a brass samovar, tea glass and ceramic pot.
  box(1.44,.09,.38,-1.60,1.40,-2.08,darkWood,g,'tea shelf');
  for(let x of [-2.08,-1.10])box(.08,.33,.13,x,1.23,-2.17,darkWood);
  const samovar=new T.Group();samovar.position.set(-1.77,1.45,-2.04);samovar.name='brass samovar';g.add(samovar);
  cylinder(.15,.19,.075,0,.04,0,brass,samovar);cylinder(.16,.18,.30,0,.22,0,brass,samovar,16);sphere(.168,0,.36,0,brass,samovar);cylinder(.11,.085,.09,0,.46,0,brass,samovar);sphere(.04,0,.53,0,darkWood,samovar);
  box(.12,.032,.04,.18,.12,0,brass,samovar);cylinder(.022,.022,.09,.24,.085,0,brass,samovar);
  const glass=mat('#d09e62',.17,.1);cylinder(.073,.057,.12,-1.38,1.52,-2.04,glass);cylinder(.095,.095,.018,-1.38,1.465,-2.04,cream);
  // Small earthenware plant pot at the doorway.
  const plant=new T.Group();plant.position.set(2.50,.02,-1.54);plant.name='plant';g.add(plant);
  cylinder(.19,.12,.27,0,.135,0,brick,plant);cylinder(.195,.195,.04,0,.27,0,ochre,plant);cylinder(.16,.16,.022,0,.29,0,darkWood,plant);
  for(let i=0;i<7;i++){const a=i*2.39996;let stem=new T.Mesh(new T.CylinderGeometry(.013,.025,.34,6),leaf2);stem.position.set(Math.sin(a)*.075,.46,Math.cos(a)*.075);stem.rotation.z=Math.sin(a)*.45;plant.add(stem);let l=sphere(.12,Math.sin(a)*.12,.64+(i%3)*.07,Math.cos(a)*.12,i%2?leaf:leaf2,plant);l.scale.set(.75,1.45,.55);l.rotation.z=Math.sin(a)*.6;}
  // Two understated books on a wall ledge.
  box(.82,.075,.28,.10,1.62,-2.08,wood);
  for(let i=0;i<3;i++){let b=box(.12,.31-(i*.03),.17,-.08+i*.135,1.82,-2.06,[red,teal,ochre][i]);b.rotation.z=(i-1)*.025;}
  // Simple baseboards secure the visual continuity of the room.
  box(4.03,.13,.09,-.87,.085,-2.19,wood);box(.79,.13,.09,2.50,.085,-2.19,wood);box(.09,.13,4.57,-2.8,.085,0,wood);
  return {group:g,identity:WORLD_IDENTITY, key, trunk, door, rug};
}
