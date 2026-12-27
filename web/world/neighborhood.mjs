/** Original procedural expansion preview; not part of the active episode-one story. */
import {inlays} from './details.mjs';
export const NEIGHBORHOOD_IDENTITY = Object.freeze({
  id:'zero-neighborhood-reserved-001', revision:1, canonical:false,
  location:'reserved-neighborhood', referenceOnly:true,
  units:'meters', width:15.8, depth:10.4,
  scaleCharacter:[0,0.12,2.0],
  buildings:[
    {id:'zero-apartment-exterior',center:[-5.7,0,-2.75],width:3.05,height:4.15,depth:3.20},
    {id:'brick-home',center:[-1.85,0,-2.95],width:3.35,height:3.45,depth:3.0},
    {id:'tea-corner',center:[2.15,0,-2.65],width:3.25,height:2.86,depth:3.30},
    {id:'green-door-home',center:[5.8,0,-3.0],width:2.95,height:3.85,depth:2.86}
  ],
});
export function createNeighborhood(T) {
  const g=new T.Group();g.name='Reserved neighborhood / non-canonical';
  const mat=(c,rough=.85,metal=0)=>new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});
  const M={base:mat('#263e3b'),street:mat('#727e79'),stone:mat('#c6bda8'),seam:mat('#a29a87'),cream:mat('#dfc29b'),clay:mat('#bd8664'),brick:mat('#b36f50'),sand:mat('#d7bc90'), ochre:mat('#c79a5e'), teal:mat('#245e62'), blue:mat('#315c63'),window:mat('#213634'),glass:mat('#527175',.54,.02),roof:mat('#8c583f'),darkWood:mat('#65462e'),wood:mat('#9a693e'), brass:mat('#cda66e',.42,.34),leaf:mat('#608560'),leaf2:mat('#739668'),leaf3:mat('#476e57'),rust:mat('#a44f35'),white:mat('#e2d5b9'),green:mat('#40675d'),black:mat('#293c3b')};
  function box(w,h,d,x,y,z,m,p=g,name=''){let o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;o.name=name;p.add(o);return o;}
  function cylinder(rt,rb,h,x,y,z,m,p=g,sides=12){let o=new T.Mesh(new T.CylinderGeometry(rt,rb,h,sides),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;}
  function orb(r,x,y,z,m,p=g,shape=0){let a=shape?new T.IcosahedronGeometry(r,1):new T.SphereGeometry(r,12,8);let o=new T.Mesh(a,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;}
  // Compact floating block, with sidewalks physically raised above the street.
  box(15.8,.30,10.4,0,-.17,0,M.base,g,'neighborhood block');
  box(15.55,.10,10.16,0,.03,0,M.sand);
  box(15.55,.045,2.78,0,.093,1.02,M.street,g,'quiet lane');
  box(15.55,.105,1.10,0,.108,3.00,M.stone,g,'front sidewalk');
  box(15.55,.105,.95,0,.108,-.845,M.stone,g,'back sidewalk');
  for(let i=0;i<15;i++){
    const x=-7.26+i*1.04;
    box(.99,.026,.13,x,.175,2.44,M.cream);box(.99,.026,.13,x,.175,-.36,M.cream);
    box(.014,.007,.94,x,.165,3.02,M.seam);box(.014,.007,.82,x,.165,-.84,M.seam);
  }
  // One understated crossing, not a road-simulation system.
  for(let i=0;i<6;i++)box(.98,.009,.22,.02,.119,-.02+i*.38,M.white).castShadow=false;
  // Tiny side alleys between buildings unify all four references.
  for(let x of [-3.75,.12,4.0])box(.52,.037,4.80,x,.102,-2.70,M.stone,g,'stone alley');
  box(15.55,.10,1.45,0,.10,4.43,M.stone,g,'front pocket plaza');
  for(let i=0;i<12;i++){
    const x=-7.1+i*1.28;box(.018,.006,1.43,x,.154,4.45,M.seam);
  }
  // Geometry helpers for the Iranian-inspired façades.
  function archPanel(w,h,depth,m,p,x,y,z){
    const shape=new T.Shape();const r=w/2;shape.moveTo(-r,0);shape.lineTo(-r,h-r);shape.absarc(0,h-r,r,Math.PI,0,true);shape.lineTo(r,0);shape.closePath();
    const mesh=new T.Mesh(new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:18}),m);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;p.add(mesh);return mesh;
  }
  function windowAt(p,x,y,z,w=.63,h=.79,frame=M.teal){
    box(w+.10,h+.12,.09,x,y,z,frame,p);box(w-.02,h-.02,.055,x,y,z+.064,M.glass,p);
    box(.049,h,.08,x,y,z+.101,frame,p);box(w,.045,.08,x,y,z+.101,frame,p);
    box(w+.20,.075,.22,x,y-h/2-.078,z+.06,M.cream,p);
  }
  function doorAt(p,x,z,c=M.teal,w=.84,h=1.77){
    archPanel(w+.15,h+.12,.07,M.darkWood,p,x,.12,z+.01);archPanel(w,h,.09,c,p,x,.12,z+.055);
    box(w*.64,.48,.035,x,.59,z+.166,M.blue,p);box(w*.64,.48,.035,x,1.14,z+.166,M.blue,p);
    orb(.046,x+w*.31,.91,z+.196,M.brass,p);box(w+.20,.09,.26,x,.16,z+.13,M.cream,p);
  }
  function home(def,index){const {center,width:w,height:h,depth:d}=def;const p=new T.Group();p.position.set(...center);p.name=def.id;g.add(p);
    const base=index===0?M.cream:index===1?M.brick:M.sand;box(w,h,d,0,h/2,.0,base,p);
    // Plinth, cornices and modest flat-roof parapets.
    box(w+.12,.16,d+.12,0,.105,0,M.ochre,p);box(w+.19,.14,d+.19,0,h+.075,0,M.roof,p);
    for(let x of [-w/2,w/2])box(.13,.30,d+.02,x,h+.24,0,M.clay,p);
    box(w+.12,.30,.13,0,h+.24,-d/2,M.clay,p);box(w+.12,.30,.13,0,h+.24,d/2,M.clay,p);
    const z=d/2;
    if(index===0){ // Exterior continuity: cream plaster, teal framed door/window.
      doorAt(p,.71,z,M.teal,.87,1.82);windowAt(p,-.78,1.15,z,.76,.9,M.teal);
      windowAt(p,-.68,2.98,z,.75,.91,M.teal);windowAt(p,.70,2.98,z,.75,.91,M.teal);
      box(w,.09,.08,0,2.18,z+.045,M.ochre,p);
    } else if(index===1){
      doorAt(p,-.80,z,M.darkWood,.85,1.8);windowAt(p,.75,1.16,z,.85,.85,M.teal);
      for(let x of [-.77,.77]){archPanel(.95,1.08,.04,M.cream,p,x,2.17,z+.035);archPanel(.72,.86,.06,M.glass,p,x,2.25,z+.082);box(.045,.76,.08,x,2.72,z+.16,M.teal,p);box(.70,.045,.08,x,2.65,z+.16,M.teal,p);}
      for(let j=1;j<10;j++){const y=.27+j*.30;if(y>1.24&&y<1.88||y>2.42&&y<3.0)continue;for(let i=0;i<7;i++){const x=-1.42+i*.45;box(.30,.017,.024,x+((j%2)*.10),y,z+.018,M.clay,p);}}
    } else {
      doorAt(p,0,z,M.green,.88,1.84);windowAt(p,-.67,2.83,z,.66,.82,M.teal);windowAt(p,.67,2.83,z,.66,.82,M.teal);
      const lintel=box(w*.8,.15,.13,0,2.03,z+.07,M.teal,p);
      for(let i=0;i<7;i++){let t=box(.13,.13,.025,-.67+i*.22,2.03,z+.146,i%2?M.ochre:M.cream,p);t.rotation.z=Math.PI/4;}
    }
    // Narrow Juliet balconies, glazed tile bands and seasonal planters.
    const trim=[];
    if(index!==1){
      const floor=index===0?2.45:2.33;
      box(2.46,.085,.38,0,floor,z+.17,M.cream,p);
      for(const y of [.12,.42])trim.push([M.black,0,floor+y,z+.34,2.4,.03,.03]);
      for(let i=-9;i<=9;i++){
        trim.push([M.black,i*.13,floor+.23,z+.34,.019,.42,.019]);
        if(i%2===0)trim.push([M.brass,i*.13,floor+.255,z+.34,.063,.063,.033,0,Math.PI/4]);
      }
      for(const x of [-.75,.75]){
        box(.62,.165,.22,x,floor+.13,z+.205,M.rust,p);
        for(let i=-2;i<=2;i++){
          orb(.093,x+i*.102,floor+.24+Math.cos(i)*.037,z+.2,i%2?M.leaf:M.leaf3,p,1);
          orb(.052,x+i*.102,floor+.31+Math.cos(i)*.05,z+.264,i%2?M.white:M.ochre,p,1);
        }
      }
    }
    const count=Math.floor(w/.15);
    for(let i=0;i<count;i++){
      const x=(i-(count-1)/2)*.15;
      trim.push([M.teal,x,h-.074,z+.024,.146,.138,.042],
                [i%2?M.white:M.ochre,x,h-.074,z+.052,.073,.073,.016,0,Math.PI/4]);
    }
    inlays(T,p,'glazed cornice and rails',trim);
    // Authored rooftop object silhouettes, nothing borrowed.
    if(index!==1){box(.40,.37,.44,-.68,h+.27,-.55,M.clay,p);box(.53,.07,.53,-.68,h+.47,-.55,M.roof,p);}
    if(index===1){cylinder(.35,.38,.45,.68,h+.31,-.48,M.black,p,16);cylinder(.38,.38,.055,.68,h+.56,-.48,M.brass,p,16);}
    if(index===0){
      const vents=[];
      box(.81,.76,.72,.54,h+.52,.35,M.blue,p,'roof cooler');
      box(.91,.065,.82,.54,h+.92,.35,M.stone,p);
      box(.42,.43,.65,.54,h+.37,-.31,M.seam,p);
      for(let i=0;i<9;i++)vents.push([M.stone,.54,h+.30+i*.061,.724,.69,.022,.035]);
      inlays(T,p,'cooler vents',vents);
    }
    return p;
  }
  // A brandless corner café: canopy and tea-service silhouette instead of signage.
  function shop(def){const {center,width:w,height:h,depth:d}=def;const p=new T.Group();p.position.set(...center);p.name=def.id;g.add(p);const z=d/2;
    box(w,h,d,0,h/2,0,M.clay,p);box(w+.15,.14,d+.15,0,h+.075,0,M.roof,p);box(w+.12,.26,.14,0,h+.23,z,M.cream,p);
    box(w+.06,.12,d+.06,0,.1,0,M.ochre,p);
    // Glazed storefront, narrow service entrance and small brass tea urn symbol.
    box(1.87,1.42,.10,-.49,1.13,z,M.darkWood,p);box(1.72,1.27,.065,-.49,1.13,z+.075,M.glass,p);
    for(let x of [-1.04,-.48,.08])box(.052,1.28,.085,x,1.13,z+.13,M.darkWood,p);
    box(1.87,.052,.09,-.49,1.12,z+.13,M.darkWood,p);
    doorAt(p,1.08,z,M.teal,.70,1.77);
    box(2.15,.18,.27,-.45,.42,z+.17,M.wood,p);
    box(2.52,.38,.085,-.37,2.43,z+.075,M.teal,p); // clean fascia, intentionally no trademark or writing
    const icon=new T.Group();icon.position.set(-.37,2.43,z+.17);p.add(icon);
    cylinder(.11,.075,.12,0,-.025,0,M.brass,icon,18);cylinder(.14,.14,.026,0,-.095,0,M.brass,icon,20);
    const handle=new T.Mesh(new T.TorusGeometry(.048,.014,8,16),M.brass);handle.position.set(.13,-.018,.006);icon.add(handle);
    // Segmented cloth awning, tilted over the real door and window.
    for(let i=0;i<9;i++){let a=box(.335,.035,.68,-1.46+i*.332,2.09,z+.34,i%2?M.cream:M.teal,p);a.rotation.x=.20;box(.327,.17,.045,-1.46+i*.332,1.992,z+.68,i%2?M.cream:M.teal,p);}
    for(let x of [-1.44,1.19]){let s=box(.035,.67,.035,x,1.84,z+.34,M.brass,p);s.rotation.x=.72;}
    return p;
  }
  home(NEIGHBORHOOD_IDENTITY.buildings[0],0);home(NEIGHBORHOOD_IDENTITY.buildings[1],1);shop(NEIGHBORHOOD_IDENTITY.buildings[2]);home(NEIGHBORHOOD_IDENTITY.buildings[3],2);
  // Street trees, each silhouette derived from deterministic low-poly mesh geometry.
  function tree(x,z,seed){const p=new T.Group();p.position.set(x,.12,z);g.add(p);p.name='street tree';box(.85,.08,.85,0,.045,0,M.brick,p);box(.70,.06,.70,0,.09,0,M.roof,p);
    cylinder(.066,.098,1.36,0,.78,0,M.darkWood,p,9);
    for(let i=0;i<5;i++){const a=i*2.39+seed;let branch=cylinder(.027,.043,.48,Math.sin(a)*.09,1.30,Math.cos(a)*.12,M.darkWood,p,7);branch.rotation.x=Math.cos(a)*.57;branch.rotation.z=Math.sin(a)*.56;}
    for(let i=0;i<8;i++){const a=i*2.39996+seed;let node=orb(.32+(i%3)*.035,Math.sin(a)*.29,1.54+(i%3)*.17,Math.cos(a)*.29,[M.leaf,M.leaf2,M.leaf3][i%3],p,1);node.scale.set(1,1.10,.95);}
  }
  tree(-5.95,3.13,.77);tree(-2.10,3.10,1.2);tree(3.90,3.12,2.3);tree(6.32,-.82,3.1);
  // Public sitting spots, durable wood/steel and no brand marks.
  function bench(x,z,rotation=0){const p=new T.Group();p.position.set(x,.155,z);p.rotation.y=rotation;g.add(p);p.name='bench';
    for(let x of [-.52,.52]){box(.06,.40,.42,x,.20,0,M.black,p);box(.065,.60,.06,x,.50,-.18,M.black,p);}
    for(let j=0;j<4;j++)box(1.24,.06,.088,0,.40,-.14+j*.095,M.wood,p);for(let j=0;j<3;j++)box(1.24,.075,.055,0,.57+j*.105,-.18,M.wood,p);
  }
  bench(-4.12,3.40,.08);bench(4.90,3.39,-.07);
  // A small café table and chairs on the pavement, stable future-stage props.
  function table(x,z){const p=new T.Group();p.position.set(x,.15,z);g.add(p);p.name='cafe furniture';
    cylinder(.29,.29,.06,0,.65,0,M.wood,p,20);cylinder(.04,.04,.57,0,.34,0,M.black,p,9);cylinder(.19,.19,.037,0,.04,0,M.black,p,20);
    for(let side of [-1,1]){const chair=new T.Group();chair.position.set(side*.53,0,.06);chair.rotation.y=side*Math.PI/2;p.add(chair);box(.31,.045,.30,0,.35,0,M.wood,chair);for(let ix of [-.12,.12])for(let iz of [-.10,.10])box(.035,.34,.035,ix,.17,iz,M.black,chair);box(.31,.24,.055,0,.53,-.14,M.teal,chair);}
    cylinder(.06,.045,.11,-.10,.73,0,M.brass,p);cylinder(.085,.085,.02,-.10,.694,0,M.cream,p);
  }
  table(2.13,-.86);
  // Street lamps with amber glass prisms (daylight references, no animated lighting).
  function lamp(x,z){const p=new T.Group();p.position.set(x,.15,z);g.add(p);p.name='lane lamp';cylinder(.075,.12,.14,0,.07,0,M.black,p);cylinder(.033,.048,2.1,0,1.16,0,M.black,p,10);box(.40,.05,.05,.15,2.21,0,M.black,p);box(.21,.24,.22,.31,2.08,0,M.brass,p);box(.16,.18,.17,.31,2.08,.014,M.cream,p);box(.26,.06,.26,.31,2.23,0,M.black,p);}
  lamp(-7.1,2.9);lamp(.9,3.3);lamp(7.10,-.83);
  // Terracotta pots near the entrance and little geometric sidewalk bollards.
  function pot(x,z){const p=new T.Group();p.position.set(x,.15,z);g.add(p);cylinder(.13,.085,.19,0,.095,0,M.rust,p);for(let i=0;i<5;i++){let a=i*2.39;let l=orb(.08,Math.sin(a)*.09,.28+(i%3)*.055,Math.cos(a)*.09,i%2?M.leaf:M.leaf2,p,1);l.scale.set(.65,1.25,.78);}}
  pot(-6.75,-.78);pot(5.1,-.9);
  for(let i=0;i<8;i++){const x=-6.85+i*1.90;if(Math.abs(x)<.8)continue;cylinder(.065,.078,.36,x,.315,2.62,M.darkWood,g,10);cylinder(.075,.075,.035,x,.51,2.62,M.brass,g,10);}
  // Shallow stone-lined water channels at the curbs, bridged at the crossing.
  const channels=[];
  for(const z of [-.19,2.27]){
    for(const sign of [-1,1]){
      channels.push([M.base,4.14*sign,.117,z,7.2,.005,.155]);
      for(const edge of [-1,1])channels.push([M.seam,4.14*sign,.127,z+.084*edge,7.2,.025,.023]);
      for(let i=0;i<12;i++){
        for(let j=0;j<4;j++)channels.push([M.black,sign*(.62+i*.605+j*.045),.129,z,.022,.018,.16]);
      }
    }
  }
  inlays(T,g,'curb channels',channels);
  return {group:g,identity:NEIGHBORHOOD_IDENTITY};
}
