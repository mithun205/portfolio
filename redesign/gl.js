import * as THREE from "three";

const canvas = document.getElementById("gl");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
} catch (e) {
  canvas.remove();
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(0, 0, 7);

const isMobile = innerWidth < 760;
const COUNT = isMobile ? 4000 : 9000;

/* ---------- particle orb ---------- */
const pos = new Float32Array(COUNT * 3);
const rnd = new Float32Array(COUNT);
const golden = Math.PI * (3 - Math.sqrt(5));
for (let i = 0; i < COUNT; i++) {
  const y = 1 - (i / (COUNT - 1)) * 2;
  const r = Math.sqrt(1 - y * y);
  const t = golden * i;
  const R = 2.1;
  pos[i * 3] = Math.cos(t) * r * R;
  pos[i * 3 + 1] = y * R;
  pos[i * 3 + 2] = Math.sin(t) * r * R;
  rnd[i] = Math.random();
}
const geo = new THREE.BufferGeometry();
geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
geo.setAttribute("aRand", new THREE.BufferAttribute(rnd, 1));

const uniforms = {
  uTime: { value: 0 },
  uScroll: { value: 0 },
  uMouse: { value: new THREE.Vector2() },
  uPixel: { value: renderer.getPixelRatio() },
  uC1: { value: new THREE.Color("#38e1ff") },
  uC2: { value: new THREE.Color("#8b5cf6") },
};

const orbMat = new THREE.ShaderMaterial({
  uniforms,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  vertexShader: /* glsl */ `
    uniform float uTime, uScroll, uPixel;
    uniform vec2 uMouse;
    attribute float aRand;
    varying float vMix;
    varying float vAlpha;
    void main() {
      vec3 p = position;
      vec3 n = normalize(p);
      float w = sin(p.x * 1.8 + uTime * .7) * sin(p.y * 2.2 + uTime * .55) * sin(p.z * 1.9 + uTime * .45);
      p += n * w * .35;
      // cursor dent
      vec3 m = vec3(uMouse * 2.2, 2.0);
      float d = distance(normalize(p) * 2.1, m);
      p += n * smoothstep(1.6, 0., d) * .45;
      // scroll scatter
      p += n * uScroll * (1.5 + aRand * 4.);
      vec4 mv = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * mv;
      gl_PointSize = (1.4 + aRand * 2.2) * uPixel * (6. / -mv.z);
      vMix = p.y * .25 + .5 + w * .3;
      vAlpha = .55 + aRand * .45;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 uC1, uC2;
    uniform float uScroll;
    varying float vMix;
    varying float vAlpha;
    void main() {
      float d = length(gl_PointCoord - .5);
      if (d > .5) discard;
      float a = smoothstep(.5, .0, d) * vAlpha * (1. - uScroll * .55);
      gl_FragColor = vec4(mix(uC1, uC2, clamp(vMix, 0., 1.)), a);
    }`,
});
const orb = new THREE.Points(geo, orbMat);

/* ---------- orbit rings ---------- */
const ringGroup = new THREE.Group();
function ring(radius, tiltX, tiltZ, opacity) {
  const pts = [];
  for (let i = 0; i <= 256; i++) {
    const a = (i / 256) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
  }
  const g = new THREE.BufferGeometry().setFromPoints(pts);
  const m = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity });
  const l = new THREE.Line(g, m);
  l.rotation.set(tiltX, 0, tiltZ);
  ringGroup.add(l);
  // satellite
  const s = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  s.userData = { radius, speed: 0.25 + Math.random() * 0.3, off: Math.random() * 6 };
  l.add(s);
  return l;
}
const rings = [ring(3.0, 1.2, 0.3, 0.12), ring(3.5, 1.45, -0.5, 0.08), ring(2.7, 0.4, 1.1, 0.06)];

const hero = new THREE.Group();
hero.add(orb, ringGroup);
scene.add(hero);

/* ---------- starfield ---------- */
const STARS = isMobile ? 600 : 1500;
const sp = new Float32Array(STARS * 3);
for (let i = 0; i < STARS; i++) {
  sp[i * 3] = (Math.random() - 0.5) * 40;
  sp[i * 3 + 1] = (Math.random() - 0.5) * 40;
  sp[i * 3 + 2] = -Math.random() * 30 - 2;
}
const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
const stars = new THREE.Points(
  starGeo,
  new THREE.PointsMaterial({ color: 0x9fb4ff, size: 0.04, transparent: true, opacity: 0.6, depthWrite: false })
);
scene.add(stars);

/* ---------- interaction ---------- */
const mouse = new THREE.Vector2();
const smooth = new THREE.Vector2();
addEventListener("pointermove", (e) => {
  mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
});

// theme changes from the App Lab
// app.js sets --p / --p2 before this module loads, so start from those
const css = getComputedStyle(document.documentElement);
const startC1 = css.getPropertyValue("--p").trim(), startC2 = css.getPropertyValue("--p2").trim();
if (startC1) uniforms.uC1.value.set(startC1);
if (startC2) uniforms.uC2.value.set(startC2);
const target1 = uniforms.uC1.value.clone();
const target2 = uniforms.uC2.value.clone();
addEventListener("theme", (e) => {
  target1.set(e.detail.c1);
  target2.set(e.detail.c2);
});

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
resize();
addEventListener("resize", resize);

let running = true;
document.addEventListener("visibilitychange", () => {
  running = !document.hidden;
  if (running) requestAnimationFrame(tick);
});

const clock = new THREE.Clock();
function tick() {
  if (!running) return;
  const t = clock.getElapsedTime();
  const vh = innerHeight;
  const sc = Math.min(scrollY / vh, 1);

  smooth.lerp(mouse, 0.06);
  uniforms.uTime.value = t;
  uniforms.uMouse.value.copy(smooth);
  uniforms.uScroll.value += (sc - uniforms.uScroll.value) * 0.08;
  uniforms.uC1.value.lerp(target1, 0.04);
  uniforms.uC2.value.lerp(target2, 0.04);

  hero.rotation.y = t * 0.08 + smooth.x * 0.5;
  hero.rotation.x = -smooth.y * 0.3;
  // on desktop the orb sits right of the hero text, then drifts to center as you scroll
  const baseX = innerWidth > 900 ? 2.2 : 0;
  hero.position.x = baseX * (1 - sc);
  hero.position.y = isMobile ? 0.6 : 0;

  ringGroup.children.forEach((l) => {
    const s = l.children[0];
    const a = t * s.userData.speed + s.userData.off;
    s.position.set(Math.cos(a) * s.userData.radius, 0, Math.sin(a) * s.userData.radius);
  });

  stars.rotation.y = t * 0.01;
  stars.position.y = (scrollY / vh) * 0.8;
  camera.position.x += (smooth.x * 0.4 - camera.position.x) * 0.05;
  camera.position.y += (smooth.y * 0.3 - camera.position.y) * 0.05;
  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
  if (!reduce) requestAnimationFrame(tick);
}
tick();
if (reduce) {
  addEventListener("scroll", () => requestAnimationFrame(tick), { passive: true });
  addEventListener("resize", () => requestAnimationFrame(tick));
  addEventListener("theme", () => setTimeout(() => {
    uniforms.uC1.value.copy(target1); uniforms.uC2.value.copy(target2); tick();
  }));
}
document.documentElement.classList.add("gl-ready");
