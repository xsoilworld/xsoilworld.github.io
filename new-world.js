import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js";
import { KTX2Loader } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/KTX2Loader.js";
import { MeshoptDecoder } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/meshopt_decoder.module.js";

const host = document.getElementById("world");
if (!host) throw new Error("3D world viewport missing");
host.innerHTML = "";
host.style.background = "#9bb7a2";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xbad4e1);
scene.fog = new THREE.Fog(0xbad4e1, 150, 360);
const camera = new THREE.PerspectiveCamera(43, host.clientWidth / host.clientHeight, .1, 800);
camera.position.set(0, 105, 170);
const renderer = new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.35));
renderer.setSize(host.clientWidth,host.clientHeight);
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.12;
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
host.appendChild(renderer.domElement);
renderer.domElement.style.touchAction="none";

scene.add(new THREE.HemisphereLight(0xeaf5ff,0x526448,1.9));
const sun=new THREE.DirectionalLight(0xffedcf,2.6);
sun.position.set(-80,130,70); sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);
sun.shadow.camera.left=-150; sun.shadow.camera.right=150;
sun.shadow.camera.top=150; sun.shadow.camera.bottom=-150;
scene.add(sun);

const groundMat=new THREE.MeshStandardMaterial({color:0x77965d,roughness:1});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(520,360),groundMat);
ground.rotation.x=-Math.PI/2; ground.position.y=-.12; ground.receiveShadow=true; scene.add(ground);

function road(x,z,w,d,rot=0){
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({color:0x343d42,roughness:.95}));
 m.rotation.x=-Math.PI/2; m.rotation.z=rot; m.position.set(x,.015,z); m.receiveShadow=true; scene.add(m);
}
function line(x,z,w,d,rot=0){
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:0xe8dfb9}));
 m.rotation.x=-Math.PI/2; m.rotation.z=rot; m.position.set(x,.035,z); scene.add(m);
}
// New urban district: a connected street grid, separate from the rural farm.
road(-65,0,150,15); road(-65,-42,15,95); road(-65,42,15,95); road(-110,0,15,110);
for(let x=-137;x<-3;x+=12) line(x,0,5,.22);
for(let z=-85;z<86;z+=12) line(-65,z,.22,5);
const plaza=new THREE.Mesh(new THREE.PlaneGeometry(35,25),new THREE.MeshStandardMaterial({color:0xb7b4a5,roughness:1}));
plaza.rotation.x=-Math.PI/2;plaza.position.set(-16,.01,-4);scene.add(plaza);

// Farm district: field lanes, soil beds and irrigation pond.
road(72,0,14,150);
const pond=new THREE.Mesh(new THREE.CircleGeometry(13,48),new THREE.MeshStandardMaterial({color:0x4b9bb0,roughness:.24,metalness:.1}));
pond.rotation.x=-Math.PI/2;pond.position.set(119,.02,48);scene.add(pond);
function fieldBed(x,z,w,d,color=0x75543a){
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({color,roughness:1}));
 m.rotation.x=-Math.PI/2;m.position.set(x,.025,z);scene.add(m);
}
for(let i=0;i<5;i++) fieldBed(48+i*8,42,5,65,i%2?0x806044:0x705039);
for(let i=0;i<6;i++) fieldBed(95, -48+i*8,54,5,i%2?0x806044:0x705039);

const ktx2=new KTX2Loader().setTranscoderPath("https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/basis/").detectSupport(renderer);
const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder);loader.setKTX2Loader(ktx2);
const loaded=new Map(),failed=[];
const status=document.createElement("div");status.className="worldtag";status.textContent="YENİ ŞEHİR + YENİ ÇİFTLİK • 3D MODELLER YÜKLENİYOR";host.appendChild(status);

function fit(root,targetHeight){
 const b=new THREE.Box3().setFromObject(root),s=b.getSize(new THREE.Vector3());
 const h=Math.max(s.y,.001);root.scale.setScalar(targetHeight/h);
 const after=new THREE.Box3().setFromObject(root);root.position.y-=after.min.y;
}
function label(text,x,z){
 const c=document.createElement("canvas");c.width=512;c.height=96;
 const ctx=c.getContext("2d");ctx.fillStyle="#09212bd9";ctx.beginPath();ctx.roundRect(4,4,504,88,18);ctx.fill();
 ctx.fillStyle="#f7e5b5";ctx.font="bold 34px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(text,256,48);
 const tex=new THREE.CanvasTexture(c);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
 sp.scale.set(12,2.2,1);sp.position.set(x,7,z);scene.add(sp);
}
const models=[
 ["city-building.glb","Şehir apartmanı",-104,-22,22],
 ["hospital.glb","Hastane",-34,-42,25],
 ["school.glb","Okul",-96,42,12],
 ["supermarket.glb","Süpermarket",-18,38,6],
 ["police-station.glb","Polis merkezi",-34,38,9],
 ["fire-station.glb","İtfaiye",-18,-42,11],
 ["modern-farmhouse.glb","Yeni çiftlik evi",48,-42,9],
 ["red-wooden-barn.glb","Ahır",103,-34,10],
 ["green-farm-tractor.glb","Yeni traktör",78,-12,3.1],
 ["combine-harvester.glb","Biçerdöver",110,8,3.8],
 ["dairy-cow.glb","Süt ineği",54,8,1.8],
 ["shorn-sheep.glb","Koyun",69,18,1.45],
 ["pig.glb","Domuz",85,26,1.25],
 ["corn-stalk-plant.glb","Mısır",47,38,2.8],
 ["wheat-bundle.glb","Buğday",88,50,2.2]
];
async function loadModel(file,name,x,z,h){
 try{
  const gltf=await new Promise((resolve,reject)=>loader.load("./public/assets/new-world/"+file,resolve,undefined,reject));
  const root=gltf.scene;fit(root,h);root.position.x=x;root.position.z=z;
  root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  scene.add(root);loaded.set(file,root);label(name,x,z);
  if(file==="corn-stalk-plant.glb"||file==="wheat-bundle.glb"){
   for(let i=1;i<7;i++){const clone=root.clone(true);clone.position.x=x+(i%3)*2.1;clone.position.z=z+Math.floor(i/3)*2.3;scene.add(clone);}
  }
  if(["dairy-cow.glb","shorn-sheep.glb","pig.glb"].includes(file)){
   for(let i=1;i<3;i++){const clone=root.clone(true);clone.position.x=x+i*2.4;clone.position.z=z+(i%2)*2.1;scene.add(clone);}
  }
  return true;
 }catch(e){failed.push(file);console.error("New-world model failed",file,e);return false;}
}
let yaw=0,zoom=1,drag=null,last={x:0,y:0},target=new THREE.Vector3(-5,0,0);
renderer.domElement.addEventListener("pointerdown",e=>{drag=e.pointerId;last={x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId);});
renderer.domElement.addEventListener("pointermove",e=>{if(drag!==e.pointerId)return;const dx=e.clientX-last.x,dy=e.clientY-last.y;yaw-=dx*.004;zoom=THREE.MathUtils.clamp(zoom+dy*.002,.65,1.5);last={x:e.clientX,y:e.clientY};});
renderer.domElement.addEventListener("pointerup",()=>drag=null);renderer.domElement.addEventListener("pointercancel",()=>drag=null);
const controls=document.createElement("div");controls.style.cssText="position:absolute;right:12px;bottom:12px;z-index:5;display:flex;gap:6px;";
for(const [t,fn] of [["Şehir",()=>target.set(-65,0,0)],["Çiftlik",()=>target.set(78,0,0)],["＋",()=>zoom=Math.max(.65,zoom-.12)],["－",()=>zoom=Math.min(1.5,zoom+.12)]]){
 const b=document.createElement("button");b.type="button";b.textContent=t;b.style.cssText="border:1px solid #fff8;border-radius:10px;background:#102b36e8;color:white;padding:9px 12px;font-weight:700;";b.onclick=fn;controls.appendChild(b);
}
host.appendChild(controls);

await Promise.all(models.map(m=>loadModel(...m)));
status.textContent=failed.length?"MODEL EKSİK: "+failed.join(", "):"YENİ ŞEHİR + YENİ ÇİFTLİK • "+loaded.size+" GERÇEK GLB MODEL HAZIR";
const clock=new THREE.Clock();
function animate(){
 requestAnimationFrame(animate);
 const a=yaw,dist=170*zoom;
 const desired=new THREE.Vector3(target.x+Math.sin(a)*dist,target.y+dist*.62,target.z+Math.cos(a)*dist);
 camera.position.lerp(desired,.045);camera.lookAt(target.x,1,target.z);
 renderer.render(scene,camera);
}
animate();
new ResizeObserver(()=>{camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);}).observe(host);
