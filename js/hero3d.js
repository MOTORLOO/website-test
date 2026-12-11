import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const LOGO = [[-1.32, 0.22], [-1.42, 0.26], [-1.52, 0.28], [-1.62, 0.29], [-1.72, 0.27], [-1.82, 0.25], [-1.92, 0.19], [-2.02, 0.1], [-2.08, 0.0], [-2.11, -0.1], [-2.13, -0.2], [-2.13, -0.3], [-2.11, -0.4], [-2.08, -0.5], [-2.01, -0.6], [-1.91, -0.69], [-1.81, -0.74], [-1.71, -0.76], [-1.61, -0.78], [-1.51, -0.77], [-1.41, -0.75], [-1.31, -0.7], [-1.21, -0.62], [-1.13, -0.52], [-1.08, -0.42], [-1.04, -0.32], [-0.99, -0.22], [-0.95, -0.12], [-0.9, -0.02], [-0.86, 0.08], [-0.82, 0.18], [-0.77, 0.28], [-0.73, 0.38], [-0.68, 0.48], [-0.62, 0.58], [-0.53, 0.68], [-0.43, 0.75], [-0.33, 0.77], [-0.23, 0.78], [-0.13, 0.78], [-0.03, 0.77], [0.07, 0.76], [0.17, 0.74], [0.27, 0.72], [0.37, 0.69], [0.47, 0.66], [0.57, 0.63], [0.67, 0.61], [0.77, 0.58], [0.87, 0.56], [0.97, 0.53], [1.07, 0.51], [1.17, 0.48], [1.27, 0.46], [1.37, 0.43], [1.47, 0.4], [1.57, 0.38], [1.67, 0.34], [1.77, 0.31], [1.87, 0.27], [1.97, 0.2], [2.05, 0.1], [2.1, 0.0], [2.12, -0.1], [2.13, -0.2], [2.12, -0.3], [2.1, -0.4], [2.05, -0.5], [1.96, -0.6], [1.86, -0.67], [1.76, -0.71], [1.66, -0.72], [1.56, -0.73], [1.46, -0.71], [1.36, -0.68], [1.26, -0.62], [1.17, -0.53], [1.11, -0.43], [1.08, -0.33], [1.07, -0.23], [1.07, -0.13], [1.09, -0.03], [1.12, 0.04]];
const stage = document.getElementById('stage');
let renderer;
try { renderer = new THREE.WebGLRenderer({antialias:true, alpha:true}); }
catch(e){ document.body.classList.add('no3d'); throw e; }
window.__3dok = true;
document.body.classList.remove('no3d');   // three.js may arrive after main.js's 4s fallback kicked in: swap the flat logo back out
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
stage.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(renderer), 0.04).texture;
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
camera.position.set(0, 0.4, 10);
const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4,5,6); scene.add(key);
const rim = new THREE.DirectionalLight(0xffffff, 1.6); rim.position.set(-5,2,-5); scene.add(rim);

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableZoom=false; controls.enablePan=false; controls.enableDamping=true;
controls.autoRotate=!reduce; controls.autoRotateSpeed=3.2;
controls.minPolarAngle=Math.PI*0.3; controls.maxPolarAngle=Math.PI*0.62;

// the logo: one continuous stroke, traced from the club logo, as a chrome tube
const mat = new THREE.MeshPhysicalMaterial({color:0xffffff, metalness:1, roughness:0.08});
let P = LOGO.map(([x,y])=>new THREE.Vector3(x,y,0));
for(let k=0;k<5;k++) P = P.map((p,i)=>(i===0||i===P.length-1)?p:p.clone().multiplyScalar(.5).addScaledVector(P[i-1],.25).addScaledVector(P[i+1],.25));
const curve = new THREE.CatmullRomCurve3(P,false,'centripetal');
const r = 0.15, logo = new THREE.Group();
logo.add(new THREE.Mesh(new THREE.TubeGeometry(curve,600,r,40,false),mat));
const cap = new THREE.SphereGeometry(r,40,24);
[0,1].forEach(t=>{const m=new THREE.Mesh(cap,mat);m.position.copy(curve.getPoint(t));logo.add(m);});
const pivot = new THREE.Group(); pivot.add(logo); scene.add(pivot);

function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
addEventListener('resize',resize); resize();
// scales the spec's logo size: 80% on desktop, full size in the phone layout. Keep in step with MAST_SIZE in main.js
const LOGO_SIZE = () => innerWidth<820 ? 1 : 0.8;
function fitScale(){
  const visH=2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*camera.position.length(), visW=visH*camera.aspect;
  return LOGO_SIZE()*Math.min(visW*(innerWidth<820?0.9:0.62), visH*1.1)/4.6;
}

// only render while the hero is on screen
let visible = true;
new IntersectionObserver(([e])=>{visible=e.isIntersecting},{threshold:0}).observe(stage);

const clock = new THREE.Clock(); let s = 0.001;
renderer.setAnimationLoop(()=>{
  const dt = clock.getDelta(), t = clock.elapsedTime;
  if(!visible) return;
  s += (1-s)*Math.min(1,dt*4);
  const sp = Math.min(1, scrollY/innerHeight);            // scroll progress through the hero
  pivot.scale.setScalar(fitScale()*s*(1-sp*0.25));
  pivot.rotation.x = sp*0.9;                               // tips toward you as you scroll away
  pivot.position.y = (reduce?0:Math.sin(t*1.2)*0.08) + (innerWidth<820?0.6:0) + sp*1.2;
  controls.update(); renderer.render(scene,camera);
});
