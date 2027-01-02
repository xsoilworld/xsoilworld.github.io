import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js";
import { KTX2Loader } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/KTX2Loader.js";
import { MeshoptDecoder } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/meshopt_decoder.module.js";

const host = document.getElementById("world");
if (!host) throw new Error("XSOIL WORLD viewport missing");
host.innerHTML = "";
host.style.background = "#9eb9a0";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xb7d0d6);
scene.fog = new THREE.Fog(0xb7d0d6, 75, 190);

const camera = new THREE.PerspectiveCamera(43, host.clientWidth / host.clientHeight, 0.1, 500);
camera.position.set(13, 11, 17);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.setSize(host.clientWidth, host.clientHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
host.appendChild(renderer.domElement);
renderer.domElement.style.touchAction = "none";

scene.add(new THREE.HemisphereLight(0xeaf5ff, 0x596b4b, 1.8));
const sun = new THREE.DirectionalLight(0xfff0d8, 3.0);
sun.position.set(-35, 55, 28);
sun.castShadow = true;
sun.shadow.mapSize.set(1536, 1536);
sun.shadow.camera.left = -70;
sun.shadow.camera.right = 70;
sun.shadow.camera.top = 70;
sun.shadow.camera.bottom = -70;
scene.add(sun);

const status = document.createElement("div");
status.className = "worldtag";
status.textContent = "XSOIL WORLD • GERÇEK 3D VARLIKLAR YÜKLENİYOR";
host.appendChild(status);

const textureCanvas = document.createElement("canvas");
textureCanvas.width = textureCanvas.height = 512;
const ctx = textureCanvas.getContext("2d");
ctx.fillStyle = "#667f4e";
ctx.fillRect(0, 0, 512, 512);
for (let i = 0; i < 14000; i++) {
  const shade = Math.random();
  ctx.fillStyle = shade > .55 ? "rgba(176,190,117,.22)" : "rgba(31,66,36,.2)";
  const x = Math.random() * 512, y = Math.random() * 512;
  ctx.fillRect(x, y, 1 + Math.random() * 2, 1 + Math.random() * 3);
}
const grassTexture = new THREE.CanvasTexture(textureCanvas);
grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
grassTexture.repeat.set(24, 24);
grassTexture.colorSpace = THREE.SRGBColorSpace;
grassTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(240, 240),
  new THREE.MeshStandardMaterial({ map: grassTexture, roughness: 1 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -.06;
ground.receiveShadow = true;
scene.add(ground);

const dirtTextureCanvas = document.createElement("canvas");
dirtTextureCanvas.width = dirtTextureCanvas.height = 256;
const dctx = dirtTextureCanvas.getContext("2d");
dctx.fillStyle = "#9a805c";
dctx.fillRect(0, 0, 256, 256);
for (let i = 0; i < 2200; i++) {
  dctx.fillStyle = i % 2 ? "rgba(58,43,28,.16)" : "rgba(225,199,151,.2)";
  dctx.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 3, 1 + Math.random() * 2);
}
const dirtTexture = new THREE.CanvasTexture(dirtTextureCanvas);
dirtTexture.wrapS = dirtTexture.wrapT = THREE.RepeatWrapping;
dirtTexture.repeat.set(2, 16);
const lane = new THREE.Mesh(
  new THREE.PlaneGeometry(7, 150),
  new THREE.MeshStandardMaterial({ map: dirtTexture, roughness: 1 })
);
lane.rotation.x = -Math.PI / 2;
lane.position.set(0, .005, 5);
lane.receiveShadow = true;
scene.add(lane);

const ktx2Loader = new KTX2Loader()
  .setTranscoderPath("https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/basis/")
  .detectSupport(renderer);
const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
loader.setKTX2Loader(ktx2Loader);
const mixers = [];
const assets = new Map();
const failures = [];
let loadedCount = 0;
const required = [
  ["old-farmhouse.glb", "Ev", [-13, -13], 8],
  ["grain-silo.glb", "Tahıl silosu", [11, -13], 8],
  ["chicken-coop.glb", "Kümes", [15, 5], 4.2],
  ["medieval-windmill.glb", "Yel değirmeni", [-24, 9], 8],
  ["indian-farm-tractor.glb", "Traktör", [3, 12], 3.1],
  ["farm-plow.glb", "Pulluk", [7, 15], 2.2],
  ["dairy-cow-lod0.glb", "Süt ineği", [3, -4], 1.65],
  ["pig-lod0.glb", "Domuz", [16, 7], .85],
  ["casual-walker-lod0.glb", "Çiftlik çalışanı", [-1, 1], 1.78],
  ["pine-tree.glb", "Çam ağacı", [-36, -22], 8],
  ["oak-tree.glb", "Meşe ağacı", [34, -21], 8],
  ["olive-tree.glb", "Zeytin ağacı", [31, 24], 6.5],
  ["wheat-patch-lod0.glb", "Buğday tarlası", [-10, 23], 1.05]
];

function fitModel(root, height) {
  const initial = new THREE.Box3().setFromObject(root);
  const currentHeight = Math.max(initial.getSize(new THREE.Vector3()).y, .001);
  root.scale.setScalar(height / currentHeight);
  const fitted = new THREE.Box3().setFromObject(root);
  root.position.y -= fitted.min.y;
}
function enableShadows(root) {
  root.traverse(o => {
    if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; }
  });
}
function addLabel(text, position) {
  const canvas = document.createElement("canvas");
  canvas.width = 512; canvas.height = 96;
  const c = canvas.getContext("2d");
  c.fillStyle = "rgba(9,24,28,.78)";
  c.beginPath(); c.roundRect(4, 4, 504, 88, 18); c.fill();
  c.fillStyle = "#f4e4bd";
  c.font = "bold 38px system-ui";
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText(text, 256, 48);
  const tex = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sprite.scale.set(5.2, .98, 1);
  sprite.position.set(position[0], 3.4, position[1]);
  scene.add(sprite);
}

let player = null, playerMixer = null, playerActions = {}, activePlayerAction = "";
let tractor = null, drivingTractor = false;
let playerPos = new THREE.Vector3(0, 0, 2);
let yaw = 0, distance = 18, drag = null, lastPointer = { x: 0, y: 0 };
const keys = Object.create(null);
const touchPad = document.createElement("div");
touchPad.setAttribute("aria-label", "Karakter yön kontrolleri");
touchPad.style.cssText = "position:absolute;left:12px;bottom:12px;z-index:5;display:grid;grid-template-columns:repeat(3,44px);grid-template-rows:repeat(2,44px);gap:5px;touch-action:none;";
const padButtons = [
  ["w","▲","2 / 1"],["a","◀","1 / 2"],["s","▼","2 / 2"],["d","▶","3 / 2"]
];
padButtons.forEach(([move,label,place]) => {
  const b=document.createElement("button");
  b.type="button"; b.dataset.move=move; b.textContent=label;
  b.setAttribute("aria-label", "Hareket "+move);
  b.style.cssText="grid-column:"+place.split(" / ")[0]+";grid-row:"+place.split(" / ")[1]+";border:1px solid #d7e6e5;border-radius:10px;background:#102b36dd;color:#fff;font-size:20px;font-weight:700;box-shadow:0 2px 8px #0007;padding:0;touch-action:none;";
  touchPad.appendChild(b);
});
host.appendChild(touchPad);
const movementButtons = [...host.querySelectorAll("[data-move]")];
movementButtons.forEach(button => {
  button.style.touchAction = "none";
  button.addEventListener("pointerdown", e => { e.preventDefault(); keys[button.dataset.move] = true; button.setPointerCapture(e.pointerId); });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(type => button.addEventListener(type, () => keys[button.dataset.move] = false));
});
document.addEventListener("keydown", e => {
  const key = e.key.toLowerCase();
  if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) { keys[key] = true; e.preventDefault(); }
});
document.addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);

renderer.domElement.addEventListener("pointerdown", e => {
  drag = e.pointerId;
  lastPointer = { x: e.clientX, y: e.clientY };
  renderer.domElement.setPointerCapture(e.pointerId);
});
renderer.domElement.addEventListener("pointermove", e => {
  if (drag !== e.pointerId) return;
  const dx = e.clientX - lastPointer.x;
  const dy = e.clientY - lastPointer.y;
  yaw -= dx * .006;
  distance = THREE.MathUtils.clamp(distance + dy * .045, 8, 38);
  lastPointer = { x: e.clientX, y: e.clientY };
});
renderer.domElement.addEventListener("pointerup", () => drag = null);
renderer.domElement.addEventListener("pointercancel", () => drag = null);

document.querySelectorAll("[data-zoom]").forEach(button => button.addEventListener("click", e => {
  e.stopImmediatePropagation();
  if (button.dataset.zoom === "in") distance = Math.max(8, distance - 3);
  else if (button.dataset.zoom === "out") distance = Math.min(38, distance + 3);
  else { distance = 18; yaw = 0; }
}));

function setPlayerAnimation(name) {
  if (!playerMixer) return;
  const action = playerActions[name] || playerActions.idle || Object.values(playerActions)[0];
  if (!action || activePlayerAction === name) return;
  const previous = playerActions[activePlayerAction];
  action.reset().fadeIn(.18).play();
  if (previous) previous.fadeOut(.18);
  activePlayerAction = name;
}
function loadAsset(file, label, pos, height) {
  return new Promise(resolve => {
    loader.load("./public/assets/models/" + file, gltf => {
      const root = gltf.scene;
      fitModel(root, height);
      root.position.x = pos[0];
      root.position.z = pos[1];
      enableShadows(root);
      scene.add(root);
      assets.set(file, root);
      if (file === "indian-farm-tractor.glb") tractor = root;
      if (file === "casual-walker-lod0.glb") {
        player = root;
        player.position.set(playerPos.x, 0, playerPos.z);
        playerMixer = new THREE.AnimationMixer(player);
        for (const clip of gltf.animations || []) playerActions[clip.name.toLowerCase()] = playerMixer.clipAction(clip);
        setPlayerAnimation("idle");
      } else if (file === "dairy-cow-lod0.glb" || file === "pig-lod0.glb") {
        if (gltf.animations?.length) {
          const mixer = new THREE.AnimationMixer(root);
          const chosen = gltf.animations.find(a => /graze|root|idle/i.test(a.name)) || gltf.animations[0];
          mixer.clipAction(chosen).play();
          mixers.push(mixer);
        }
      }
      if (file === "wheat-patch-lod0.glb") {
        scene.remove(root);
        for (let row = 0; row < 3; row++) {
          for (let col = 0; col < 5; col++) {
            const patch = root.clone(true);
            patch.position.set(-10 + col * 4.25, 0, 22 + row * 4.4);
            patch.scale.copy(root.scale);
            scene.add(patch);
            cropRows.push(patch);
          }
        }
      }
      if (file === "pine-tree.glb" || file === "oak-tree.glb" || file === "olive-tree.glb") {
        const offsets = file === "pine-tree.glb"
          ? [[-47,-32],[-40,-7],[-44,20],[-34,39],[45,-34]]
          : file === "oak-tree.glb"
          ? [[43,-8],[39,38],[-28,42]]
          : [[-45,35],[-36,27],[28,40],[45,25]];
        offsets.forEach(([x,z], i) => {
          const copy = root.clone(true);
          copy.position.set(x, 0, z);
          copy.scale.copy(root.scale);
          copy.rotation.y = i * 1.13;
          scene.add(copy);
        });
      }
      loadedCount++;
      addLabel(label, pos);
      status.textContent = "XSOIL WORLD • " + loadedCount + "/" + required.length + " GERÇEK 3D MODEL YÜKLENDİ";
      resolve(root);
    }, undefined, error => {
      failures.push(file);
      console.error("GLB load failed:", file, error);
      status.textContent = "3D MODEL HATASI • " + file;
      resolve(null);
    });
  });
}

const cropPlants = window.XSOILCropPlants || [];
const cropRows = [];
function syncCropRows() {
  cropRows.forEach((group, i) => {
    const state = cropPlants[i];
    group.visible = !!state?.visible;
  });
}

async function boot() {
  await Promise.all(required.map(item => loadAsset(...item)));
  syncCropRows();
  if (failures.length) status.textContent = "MODEL EKSİK: " + failures.join(", ");
  else status.textContent = "XSOIL WORLD • TÜM " + required.length + " GERÇEK 3D MODEL HAZIR";
  const tractorButton = document.getElementById("tractorUse");
  const tractorHint = document.getElementById("tractorHint");
  if (tractorButton) tractorButton.onclick = () => {
    if (!tractor) { tractorHint.textContent = "Traktör henüz yüklenmedi."; return; }
    const distanceToTractor = Math.hypot(playerPos.x - tractor.position.x, playerPos.z - tractor.position.z);
    if (!drivingTractor && distanceToTractor > 7) { tractorHint.textContent = "Traktöre yaklaşmalısın."; return; }
    drivingTractor = !drivingTractor;
    if (player) player.visible = !drivingTractor;
    tractorHint.textContent = drivingTractor ? "Traktörden in" : "Traktöre bin";
  };
}
boot();

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), .04);
  const forward = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0);
  const right = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
  const dx = Math.sin(yaw) * forward + Math.cos(yaw) * right;
  const dz = -Math.cos(yaw) * forward + Math.sin(yaw) * right;
  const magnitude = Math.hypot(dx, dz);
  if (magnitude > .01) {
    const speed = drivingTractor ? 10 : 4.6;
    playerPos.x += dx / magnitude * speed * dt;
    playerPos.z += dz / magnitude * speed * dt;
    if (player) {
      player.rotation.y = Math.atan2(dx, dz);
      setPlayerAnimation("walk");
    }
    if (drivingTractor && tractor) {
      tractor.position.x = playerPos.x;
      tractor.position.z = playerPos.z;
      tractor.rotation.y = Math.atan2(dx, dz);
    }
  } else setPlayerAnimation("idle");
  playerPos.x = THREE.MathUtils.clamp(playerPos.x, -56, 56);
  playerPos.z = THREE.MathUtils.clamp(playerPos.z, -52, 56);
  if (player && !drivingTractor) player.position.set(playerPos.x, 0, playerPos.z);
  if (playerMixer) playerMixer.update(dt);
  mixers.forEach(mixer => mixer.update(dt));
  if (window.XSOILCropRegrowAt && performance.now() >= window.XSOILCropRegrowAt) {
    cropPlants.forEach(c => c.visible = true);
    window.XSOILCropRegrowAt = 0;
    syncCropRows();
  }
  const focus = drivingTractor && tractor ? tractor.position.clone() : playerPos.clone();
  const target = new THREE.Vector3(focus.x, 1.5, focus.z);
  const offset = new THREE.Vector3(Math.sin(yaw) * distance, distance * .55, Math.cos(yaw) * distance);
  camera.position.lerp(target.clone().add(offset), .1);
  camera.lookAt(target);
  renderer.render(scene, camera);
}
animate();
new ResizeObserver(() => {
  camera.aspect = host.clientWidth / host.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(host.clientWidth, host.clientHeight);
}).observe(host);
