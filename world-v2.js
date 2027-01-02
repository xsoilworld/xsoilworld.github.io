import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/libs/meshopt_decoder.module.js";

const host=document.getElementById("world");
if(!host) throw new Error("XSOIL WORLD viewport missing");
host.innerHTML="";
const statusTag=document.createElement("div");statusTag.textContent="XSOIL WORLD • YENİ 3D DÜNYA";statusTag.style.cssText="position:absolute;z-index:2;top:10px;left:10px;padding:8px 12px;border-radius:20px;background:#071923d9;color:#fff;font:600 12px system-ui;pointer-events:none";host.appendChild(statusTag);
host.style.background="#9fc5d0";
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9fc5d0);
scene.fog=new THREE.Fog(0x9fc5d0,75,210);
const camera=new THREE.PerspectiveCamera(48,host.clientWidth/host.clientHeight,.1,320);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.setSize(host.clientWidth,host.clientHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.12;
host.appendChild(renderer.domElement);
renderer.domElement.style.touchAction="none";
scene.add(new THREE.HemisphereLight(0xe4f4ff,0x62765b,2.0));
const sun=new THREE.DirectionalLight(0xffedcf,3.1);sun.position.set(-55,85,40);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-100;sun.shadow.camera.right=100;sun.shadow.camera.top=100;sun.shadow.camera.bottom=-100;scene.add(sun);
const mat=(c,r=.82,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const groundMat=mat(0x718b58,1),roadMat=mat(0x343b40,.95),concrete=mat(0xaaa99d,.95),glass=new THREE.MeshPhysicalMaterial({color:0x8fc1cf,roughness:.16,metalness:.15,transmission:.08,transparent:true,opacity:.78});
function box(parent,x,y,z,w,h,d,m){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
const ground=box(scene,0,-.6,15,260,1,260,groundMat);
const grid=new THREE.GridHelper(250,50,0x9cae85,0x9cae85);grid.position.y=-.08;grid.material.opacity=.12;grid.material.transparent=true;scene.add(grid);

// Farm district, with paddocks, barns, crops and a visible production yard.
const farm=new THREE.Group();scene.add(farm);
function building(x,z,w,h,d,color,roofColor,city=false){
 const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 const wall=mat(color,.9),roof=mat(roofColor,.8);
 box(g,0,h/2,0,w,h,d,wall);
 if(city){
  for(let y=1.5;y<h-.5;y+=2.4) for(let xx=-w/2+.7;xx<w/2-.35;xx+=1.5){
   box(g,xx,y,d/2+.025,.82,1.12,.05,glass);
   box(g,xx,y,-d/2-.025,.82,1.12,.05,glass);
  }
  box(g,0,h+.13,0,w+.25,.26,d+.25,roof);
  box(g,0,h+1.1,0,w*.38,1.7,d*.55,mat(0x3b5059));
 } else {
  const r=new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*.72,.9,4),roof);r.rotation.y=Math.PI/4;r.position.y=h+.35;r.castShadow=true;g.add(r);
  box(g,0,1,d/2+.035,.95,2,.07,mat(0x493629));
  for(let xx=-w/2+1;xx<w/2-1;xx+=2.2)box(g,xx,h*.55,d/2+.04,.65,.7,.08,glass);
 }
 return g;
}
building(-17,-13,10,4.5,8,0xd4c6a8,0x9c5137);
building(-5,-18,12,5,8,0xb4b9b2,0x526c70);
building(10,-16,9,4.2,7,0xe0d6bc,0x9b5738);
// Livestock product props: clearly visible eggs and stainless milk cans beside the coop.
const coopYard=new THREE.Group();coopYard.position.set(-12,0,8);scene.add(coopYard);
const eggBasket= new THREE.Mesh(new THREE.CylinderGeometry(.58,.42,.38,24,1,true),mat(0x966039));eggBasket.position.set(0,.3,0);coopYard.add(eggBasket);
const eggShell=mat(0xf2e7cf,.3);for(let i=0;i<8;i++){const a=i*Math.PI*2/8;const egg=new THREE.Mesh(new THREE.SphereGeometry(.16,18,14),eggShell);egg.scale.set(.8,1.25,.8);egg.position.set(Math.cos(a)*.28,.57,Math.sin(a)*.28);coopYard.add(egg);}
function milkCan(x,z){const g=new THREE.Group();g.position.set(x,0,z);const metal=mat(0xaab8bb,.25,.82);const body=new THREE.Mesh(new THREE.CylinderGeometry(.31,.36,.82,28),metal);body.position.y=.42;g.add(body);const neck=new THREE.Mesh(new THREE.CylinderGeometry(.17,.21,.2,24),metal);neck.position.y=.92;g.add(neck);const lid=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.07,24),mat(0x64787d,.3,.7));lid.position.y=1.05;g.add(lid);const handle=new THREE.Mesh(new THREE.TorusGeometry(.21,.035,8,24,Math.PI),metal);handle.position.y=.94;handle.rotation.x=Math.PI/2;g.add(handle);coopYard.add(g);}
milkCan(1.1,0);milkCan(2,0);
// Three townspeople occupy the farm-to-city street and plaza.
function npc(x,z,coat,cap){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const skin=mat(0xc9926e),cloth=mat(coat),dark=mat(0x29323b);const body=new THREE.Mesh(new THREE.CapsuleGeometry(.32,.55,6,12),cloth);body.position.y=1.15;g.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.22,20,16),skin);head.position.y=1.78;g.add(head);const hat=new THREE.Mesh(new THREE.CylinderGeometry(.23,.25,.13,20),mat(cap));hat.position.y=2.02;g.add(hat);for(const side of [-1,1]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.09,.48,5,10),cloth);arm.position.set(side*.39,1.25,0);arm.rotation.z=side*.12;g.add(arm);const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.11,.5,5,10),dark);leg.position.set(side*.16,.45,0);g.add(leg);}g.traverse(o=>{if(o.isMesh)o.castShadow=true;});return g;}
const townspeople=[npc(-12,39,0x356c73,0x9b7b44),npc(13,41,0x824c42,0x343c42),npc(28,53,0x475f89,0x5d4937)];

building(-21,3,13,5.2,9,0x9caa90,0x454d42);
for(let x=-29;x<=25;x+=5){box(farm,x,.16,-3,.12,.32,28,mat(0x775b36));}
const crops=[];
for(let row=0;row<7;row++)for(let col=0;col<11;col++){
 const x=-24+col*1.15,z=9+row*1.05;
 for(let k=0;k<3;k++){const stem=new THREE.Mesh(new THREE.ConeGeometry(.13,.8,5),mat(k===0?0x7f9e42:0x9db64c));stem.position.set(x+(k-1)*.2,.4,z);stem.rotation.z=(k-1)*-.18;farm.add(stem);}
}
const loader=new GLTFLoader();
loader.setCrossOrigin("anonymous");
loader.setMeshoptDecoder(MeshoptDecoder);
const localMixers=[];
const loaded=[];
const modernBuildingURL="https://mint.gg/free-3d-models/download/modern-commercial-building.glb";
const modernBuildingSlots=[[-78,94,0],[-50,137,Math.PI/2],[49,95,0],[77,160,Math.PI/2],[5,181,0]];
loader.load(modernBuildingURL,gltf=>{
 const source=gltf.scene;
 const rawBounds=new THREE.Box3().setFromObject(source);
 const rawHeight=rawBounds.getSize(new THREE.Vector3()).y;
 const scale=16/Math.max(rawHeight,.001);
 modernBuildingSlots.forEach(([x,z,rotation],index)=>{
  const model=source.clone(true);
  model.scale.setScalar(scale);
  model.rotation.y=rotation;
  const bounds=new THREE.Box3().setFromObject(model);
  model.position.set(x,-bounds.min.y,z);
  model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  scene.add(model);
 });
 loaded.push("Modern CC0 buildings × "+modernBuildingSlots.length);
 statusTag.textContent="XSOIL WORLD • MODERN 3D BİNALAR YÜKLENDİ";
},undefined,error=>{console.error("Modern building GLB failed",error);statusTag.textContent="XSOIL WORLD • MODERN BİNALAR YÜKLENEMEDİ";});

function loadModel(url,pos,scale,label){
 loader.load(url,g=>{
  const root=g.scene;const b=new THREE.Box3().setFromObject(root);const size=b.getSize(new THREE.Vector3());root.scale.setScalar(scale/Math.max(size.x,size.y,size.z));const fit=new THREE.Box3().setFromObject(root);root.position.y-=fit.min.y;root.position.add(new THREE.Vector3(...pos));
  root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});scene.add(root);loaded.push(label);
 },undefined,e=>console.warn("Model load failed",label,e));
}
function loadLocalAnimatedModel(file,pos,targetHeight,label,preferredClip){
 loader.load("./public/assets/models/"+file,gltf=>{
  const root=gltf.scene;
  const bounds=new THREE.Box3().setFromObject(root);
  const height=Math.max(bounds.getSize(new THREE.Vector3()).y,.001);
  root.scale.setScalar(targetHeight/height);
  const fitted=new THREE.Box3().setFromObject(root);
  root.position.set(pos[0],-fitted.min.y,pos[1]);
  root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  farm.add(root);
  if(gltf.animations?.length){
   const mixer=new THREE.AnimationMixer(root);
   const clip=gltf.animations.find(a=>a.name.toLowerCase()===preferredClip)||gltf.animations[0];
   mixer.clipAction(clip).play();
   localMixers.push(mixer);
  }
  loaded.push(label+" (local GLB)");
 },undefined,error=>console.warn("Local GLB failed",label,error));
}
loadLocalAnimatedModel("dairy-cow-lod0.glb",[8,1],1.5,"Dairy cow","graze");
loadLocalAnimatedModel("pig-lod0.glb",[12,3],.8,"Pig","root");
loadLocalAnimatedModel("casual-walker-lod0.glb",[-8,0],1.75,"Farm visitor","idle");
loadModel("https://tevy.dev/models/farm-tractor/v1/lod0.glb",[20,0,-5],3.5,"Tractor");
loadModel("https://tevy.dev/models/chicken-coop/v2/lod0.glb",[-12,0,4],4,"Coop");
loadModel("https://cdn.mint.gg/owned-artifacts/a60a5a2cef62fb81063937cdadca51d8dce06bd6f2336c466f22bbfd9282a922",[-6,0,30],4.5,"Modern sedan");

// MEGA CITY: 13 x 7 blocks, continuous road grid and fully modeled 3D facades.
const city=new THREE.Group();scene.add(city);
const cityRoad=mat(0x343a40,.96),sidewalk=mat(0xb8b6a9,.9),lane=mat(0xe5d9ae,.85);
const cityWidth=190,cityDepth=160,cityStartZ=72,blockStepX=14.5,blockStepZ=21.5;
box(city,0,.01,54,cityWidth,.22,15,cityRoad);
box(city,0,.12,45.8,cityWidth,.25,2.2,sidewalk);box(city,0,.12,62.2,cityWidth,.25,2.2,sidewalk);
for(let x=-92;x<=92;x+=8)box(city,x,.14,54,.12,.025,2.4,lane);
for(let row=0;row<=7;row++){
 const z=cityStartZ+row*blockStepZ-5;
 box(city,0,.01,z,cityWidth,.22,5.2,cityRoad);
 box(city,0,.12,z-3,.0+cityWidth,.22,1.1,sidewalk);
 box(city,0,.12,z+3,cityWidth,.22,1.1,sidewalk);
 for(let x=-90;x<=90;x+=8)box(city,x,.14,z,.12,.025,1.3,lane);
}
for(let col=0;col<=13;col++){
 const x=-91+col*blockStepX;
 box(city,x,.01,153,4.2,.22,190,cityRoad);
 box(city,x-2.55,.12,153,.9,.22,190,sidewalk);
 box(city,x+2.55,.12,153,.9,.22,190,sidewalk);
 for(let z=68;z<245;z+=8)box(city,x,.14,z,1.3,.025,.12,lane);
}
const palette=[0xc2c5c3,0xc7b69e,0x8ca7a8,0xd0c6b4,0x9babb0,0xb6a28f,0xb4c0b5,0xd3c6b1];
const roofPalette=[0x424e59,0x7a5142,0x5a6d65,0x6b6e76];
const buildings=[];
function cityBlock(x,z,w,h,d,color,roofColor,kind){
 const g=new THREE.Group();g.position.set(x,0,z);city.add(g);
 const wall=mat(color,.88),roof=mat(roofColor,.78),trim=mat(0xe3ded0,.7),dark=mat(0x263944,.6);
 box(g,0,h/2,0,w,h,d,wall);
 const floors=Math.max(2,Math.floor(h/2.65));
 for(let floor=0;floor<floors;floor++){
  const y=1.35+floor*2.55;
  for(const side of [-1,1]){
   const zf=side*(d/2+.035);
   for(let xx=-w/2+1;xx<w/2-.5;xx+=1.65){
    box(g,xx,y,zf,.92,1.35,.07,glass);
    box(g,xx,y-.75,zf,.98,.09,.12,trim);
    if(kind%3===0){box(g,xx,y-.05,zf+side*.23,1.12,.12,.5,trim);box(g,xx,y-.48,zf+side*.23,.08,.75,.08,trim);}
   }
   const xf=side*(w/2+.035);
   for(let zz=-d/2+1;zz<d/2-.5;zz+=1.7)box(g,xf,y,zz,.07,1.25,.92,glass);
  }
 }
 // Ground-floor shopfronts, doors, canopies and signage panels.
 for(let xx=-w/2+1.5;xx<w/2-1;xx+=3.2){
  box(g,xx,1.35,d/2+.09,2.5,2.25,.1,glass);
  box(g,xx,2.55,d/2+.2,2.8,.16,.42,mat([0x315a70,0x9c563c,0x47745e,0x554c78][kind%4]));
  box(g,xx,2.62,d/2+.43,1.7,.055,.04,trim);
 }
 box(g,0,h+.12,0,w+.35,.24,d+.35,roof);
 if(kind%4===0){const tower=box(g,0,h+1.1,0,w*.42,1.8,d*.48,dark);tower.position.y=h+1.05;}
 if(kind%4===1){for(let xx=-w/2+1;xx<w/2;xx+=2.2)box(g,xx,h+.18,0,.12,.18,d+.2,trim);}
 if(kind%4===2){const cap=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,1.8,12),roof);cap.position.set(0,h+1,0);g.add(cap);}
 g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
 return g;
}
const buildingSlots=[];
for(let row=0;row<7;row++)for(let col=0;col<13;col++){
 const x=-84+col*14.1,z=cityStartZ+row*blockStepZ+5.5;
 const w=8.4+(col%3)*.65,d=10.4+(row%2)*.8,h=9+(col%5)*2.2+(row%3)*.8;
 const fallback=cityBlock(x,z,w,h,d,palette[(row*7+col)%palette.length],roofPalette[(row+col)%roofPalette.length],row+col);
 buildings.push(fallback);buildingSlots.push({x,z,fallback,row,col});
}
// Real, textured, CC0 GLB architecture. Keep procedural fallback only if a download fails.
const architectureAssets=[
 {url:"https://grab3d.com/dl/city-block-filler/city-block-filler.glb",name:"Textured City Block",height:18,slots:buildingSlots.filter((p,i)=>i!==45&&i%13!==0)},
 {url:"https://grab3d.com/dl/office-tower/office-tower.glb",name:"Glass Office Tower",height:46,slots:buildingSlots.filter((p,i)=>i%13===0)},
 {url:"https://grab3d.com/dl/city-hall/city-hall.glb",name:"City Hall Landmark",height:25,slots:buildingSlots.filter((p,i)=>i===45)}
];
let architectureLoaded=0,architectureFailed=0;
architectureAssets.forEach(asset=>{
 loader.load(asset.url,gltf=>{
  const source=gltf.scene;
  asset.slots.forEach(slot=>{
   const model=source.clone(true);
   model.scale.setScalar(asset.height/Math.max(new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3()).y,.001));
   model.rotation.y=(slot.col%2)*Math.PI/2;
   const bounds=new THREE.Box3().setFromObject(model);
   model.position.set(slot.x,-bounds.min.y,slot.z);
   model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
   city.add(model);slot.fallback.visible=false;buildings.push(model);
  });
  architectureLoaded++;
  statusTag.textContent="XSOIL WORLD • "+architectureLoaded+"/3 GERÇEK MİMARİ PAKETİ YÜKLENDİ";
 },undefined,error=>{
  architectureFailed++;console.error("Architecture GLB failed:",asset.name,error);
  statusTag.textContent="XSOIL WORLD • "+architectureLoaded+"/3 MİMARİ MODEL YÜKLENDİ";
 });
});
for(let z=67;z<215;z+=21.5)for(let x=-88;x<=88;x+=18){
 const pole=new THREE.Group();pole.position.set(x,0,z);city.add(pole);
 const post=new THREE.Mesh(new THREE.CylinderGeometry(.07,.09,5.2,8),mat(0x39464a));post.position.y=2.6;pole.add(post);
 const arm=box(pole,.48,5.1,0,1.1,.12,.12,mat(0x39464a));const lamp=new THREE.Mesh(new THREE.SphereGeometry(.2,12,8),new THREE.MeshStandardMaterial({color:0xffedb4,emissive:0xffd27a,emissiveIntensity:1.2}));lamp.position.set(.95,4.95,0);pole.add(lamp);
}
function tree(x,z,s=1){
 const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22*s,.34*s,2.2*s,10),mat(0x64452e));trunk.position.y=1.1*s;trunk.castShadow=true;g.add(trunk);
 for(let i=0;i<4;i++){const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.45*s,2),mat([0x3f754c,0x568653,0x668f56,0x397044][i]));crown.position.set(Math.sin(i*2)*.55*s,2.4*s+(i%2)*.65*s,Math.cos(i*2)*.5*s);crown.castShadow=true;g.add(crown);}return g;
}
for(let x=-42;x<=42;x+=8){tree(x,43,1.1);tree(x,65,.9);}

// River is a defined water channel, never beneath the starting farm.
const river=new THREE.Group();scene.add(river);
const waterMat=new THREE.MeshPhysicalMaterial({color:0x167c9d,roughness:.12,metalness:.2,clearcoat:1,clearcoatRoughness:.08});
const water=box(river,0,-.02,230,190,.12,18,waterMat);
for(const side of [-1,1]){
 box(river,0,.02,230+side*9.1,150,.3,1.5,mat(0xaaa28c));
 for(let x=-70;x<=70;x+=10)tree(x,230+side*10.8,.65);
}
const bridge=new THREE.Group();bridge.position.set(0,0,230);scene.add(bridge);
box(bridge,0,1,0,12,.55,18,mat(0x858b8c));box(bridge,0,1.3,0,9,.12,17,roadMat);
for(const side of [-1,1])box(bridge,side*5.5,1.8,0,.35,1.1,17,mat(0x6f7777));
for(let i=-1;i<=1;i++)box(bridge,i*3,.15,0,.5,2.2,.5,mat(0x7b817e));
const boats=[];
function boat(x,z,color){
 const g=new THREE.Group();g.position.set(x,.06,z);scene.add(g);
 const hull=new THREE.Mesh(new THREE.CapsuleGeometry(.7,3.1,5,16),mat(color,.45,.2));hull.rotation.z=Math.PI/2;hull.scale.set(1,.52,.7);hull.position.y=.25;g.add(hull);
 box(g,0,.68,0,2.2,.25,1.3,mat(0xe5e1d5));box(g,-.25,1.05,0,1.1,.65,.9,glass);box(g,-.25,1.42,0,1.3,.12,1.1,mat(0x263d4c));
 const mast=new THREE.Mesh(new THREE.CylinderGeometry(.035,.04,1.5,8),mat(0x4b3929));mast.position.set(.85,1.35,0);g.add(mast);
 const sail=new THREE.Mesh(new THREE.PlaneGeometry(.8,1),new THREE.MeshStandardMaterial({color:0xf0e5c8,side:THREE.DoubleSide}));sail.position.set(.65,1.4,0);g.add(sail);boats.push({g,x,z});
}
boat(-42,229,0x254b61);boat(38,232,0x713d32);boat(2,225,0x3a5d68);

// Playable avatar, with articulated limbs and clear visibility.
const player=new THREE.Group();scene.add(player);player.position.set(0,0,0);
const skin=mat(0xd9a77e),shirt=mat(0x14745c),pants=mat(0x263746),boots=mat(0x171d22),hat=mat(0xcda64f);
function limb(parent,x,y,z,r,len,m){const p=new THREE.Group();p.position.set(x,y,z);const mesh=new THREE.Mesh(new THREE.CapsuleGeometry(r,len,5,10),m);mesh.position.y=-len/2;mesh.castShadow=true;p.add(mesh);parent.add(p);return p;}
const torso=box(player,0,1.18,0,.68,.85,.38,shirt);const head=new THREE.Mesh(new THREE.SphereGeometry(.25,24,18),skin);head.position.y=1.9;head.castShadow=true;player.add(head);
const hatTop=new THREE.Mesh(new THREE.CylinderGeometry(.18,.2,.17,24),hat);hatTop.position.y=2.17;player.add(hatTop);const brim=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.055,24),hat);brim.position.y=2.08;player.add(brim);
const arms=[limb(player,-.43,1.52,0,.105,.65,shirt),limb(player,.43,1.52,0,.105,.65,shirt)];
const legs=[limb(player,-.19,.78,0,.13,.72,pants),limb(player,.19,.78,0,.13,.72,pants)];
for(let side of [-1,1])box(player,side*.19,.1,.08,.26,.18,.4,boots);
const playerStart=player.position.clone();
let yaw=0,dist=12,drag=null,last={x:0,y:0};const keys={};
const buttons=[...document.querySelectorAll("[data-move]")];buttons.forEach(b=>{b.style.touchAction="none";b.addEventListener("pointerdown",e=>{e.preventDefault();keys[b.dataset.move]=true;b.setPointerCapture(e.pointerId)});["pointerup","pointercancel","lostpointercapture"].forEach(ev=>b.addEventListener(ev,()=>keys[b.dataset.move]=false));});
document.addEventListener("keydown",e=>{const k=e.key.toLowerCase();if("wasd".includes(k)){keys[k]=true;e.preventDefault();}});document.addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);
renderer.domElement.addEventListener("pointerdown",e=>{drag=e.pointerId;last={x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId);});
renderer.domElement.addEventListener("pointermove",e=>{if(drag!==e.pointerId)return;const dx=e.clientX-last.x,dy=e.clientY-last.y;yaw-=dx*.006;dist=Math.max(7,Math.min(30,dist+dy*.035));last={x:e.clientX,y:e.clientY};});
renderer.domElement.addEventListener("pointerup",()=>drag=null);renderer.domElement.addEventListener("pointercancel",()=>drag=null);
document.querySelectorAll("[data-zoom]").forEach(b=>b.addEventListener("click",e=>{e.stopImmediatePropagation();const a=b.dataset.zoom;if(a==="in")dist=Math.max(7,dist-2);else if(a==="out")dist=Math.min(30,dist+2);else{dist=12;yaw=0;}}));
const clock=new THREE.Clock();let walk=0;
function animate(){
 requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);
 localMixers.forEach(mixer=>mixer.update(dt));
 const forward=(keys.w||keys.ArrowUp?1:0)-(keys.s||keys.ArrowDown?1:0),right=(keys.d||keys.ArrowRight?1:0)-(keys.a||keys.ArrowLeft?1:0);
 const dx=Math.sin(yaw)*forward+Math.cos(yaw)*right,dz=-Math.cos(yaw)*forward+Math.sin(yaw)*right;
 const mag=Math.hypot(dx,dz);
 if(mag>.01){player.position.x+=dx/mag*6*dt;player.position.z+=dz/mag*6*dt;player.rotation.y=Math.atan2(dx,dz);walk+=dt*10;legs.forEach((p,i)=>p.rotation.x=Math.sin(walk+i*Math.PI)*.55);arms.forEach((p,i)=>p.rotation.x=Math.sin(walk+i*Math.PI+Math.PI)*.32);}
 else{legs.forEach(p=>p.rotation.x*=.7);arms.forEach(p=>p.rotation.x*=.7);}
 player.position.x=THREE.MathUtils.clamp(player.position.x,-68,68);player.position.z=THREE.MathUtils.clamp(player.position.z,-42,220);
 // Keep player out of water; bridge is the only crossing at the center.
 if(player.position.z>222&&Math.abs(player.position.x)>5)player.position.z=221.7;
 if(player.position.z>221&&Math.abs(player.position.x)>5)player.position.z=221;
 boats.forEach((b,i)=>{b.g.position.x=b.x+Math.sin(clock.elapsedTime*.18+i)*5;b.g.position.y=.06+Math.sin(clock.elapsedTime*1.6+i)*.045;b.g.rotation.z=Math.sin(clock.elapsedTime*.6+i)*.018;});
 const target=new THREE.Vector3(player.position.x,1.1,player.position.z);
 const offset=new THREE.Vector3(Math.sin(yaw)*dist,dist*.58,Math.cos(yaw)*dist);
 camera.position.lerp(target.clone().add(offset),.12);camera.lookAt(target);
 // Building fade: only the obstructing facade becomes translucent, not the whole world.
 buildings.forEach(b=>b.traverse(o=>{if(o.isMesh&&o.material&&o.userData.fade){o.material.opacity=o.userData.originalOpacity??1;o.material.transparent=o.userData.originalTransparent??false;o.userData.fade=false;}}));
 const ray=new THREE.Raycaster(player.position.clone().add(new THREE.Vector3(0,1.2,0)),new THREE.Vector3().subVectors(camera.position,player.position).normalize(),0,camera.position.distanceTo(player.position));
 const hits=ray.intersectObjects(buildings,true);if(hits.length){let root=hits[0].object;while(root.parent&&root.parent!==scene)root=root.parent;root.traverse(o=>{if(o.isMesh&&o.material){if(!o.userData.fadeMaterialReady){o.userData.originalOpacity=o.material.opacity??1;o.userData.originalTransparent=o.material.transparent??false;o.material=o.material.clone();o.userData.fadeMaterialReady=true;}o.material.transparent=true;o.material.opacity=.22;o.userData.fade=true;}});}
 renderer.render(scene,camera);
}
animate();
new ResizeObserver(()=>{camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);}).observe(host);
