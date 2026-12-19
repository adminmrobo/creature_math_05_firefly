// firefly-render.js — 엔진이 계산한 점들을 글자로 그리기 (Three.js)
// 꽁무니 등은 숫자, 몸통은 자음, 날개는 모음. 밤 풀밭과 빛 번짐이 여기 들어 있다.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { GLYPHS } from './firefly-core.js';

const COLS = 8, ROWS = 4, CELL = 64;

function glyphAtlas() {
  const c = document.createElement('canvas');
  c.width = COLS * CELL; c.height = ROWS * CELL;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = "700 50px 'Noto Sans KR','Noto Sans CJK KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif";
  [...GLYPHS].forEach((ch, i) => g.fillText(ch, (i % COLS + 0.5) * CELL, (Math.floor(i / COLS) + 0.54) * CELL));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

function nightSky() {                        // 밤하늘: 위는 짙은 남색, 지평선 근처는 보랏빛
  const c = document.createElement('canvas');
  c.width = 16; c.height = 512;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 0, 512);
  grd.addColorStop(0, '#03060f'); grd.addColorStop(0.55, '#0a1330'); grd.addColorStop(0.8, '#1a1838'); grd.addColorStop(1, '#05080c');
  g.fillStyle = grd; g.fillRect(0, 0, 16, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  return t;
}

const VERT = /* glsl */`
attribute vec3 aColor; attribute float aSize; attribute float aGlyph; attribute float aKind;
uniform float uScale;
varying vec3 vColor; varying float vGlyph;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float dist = -mv.z;
  float haze = aKind > 3.5 ? 1.0 : clamp(1.3 - dist / 45.0, 0.35, 1.0);
  vColor = aColor * haze;
  vGlyph = aGlyph;
  float base = aKind > 3.5 ? aSize * 0.003 : aSize * 0.032;   // 별은 거리와 상관없이 작게
  gl_PointSize = aKind > 3.5 ? aSize * 0.5 : max(1.6, base * uScale / dist);
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = /* glsl */`
uniform sampler2D uAtlas;
varying vec3 vColor; varying float vGlyph;
void main(){
  float col = mod(vGlyph, ${COLS}.0), row = floor(vGlyph / ${COLS}.0);
  vec2 uv = vec2((col + gl_PointCoord.x) / ${COLS}.0, 1.0 - (row + gl_PointCoord.y) / ${ROWS}.0);
  float a = texture2D(uAtlas, uv).r;
  if (a < 0.02) discard;
  gl_FragColor = vec4(vColor, a);
}`;

export function createView(container, meadow, opt = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: !!opt.capture });
  renderer.setPixelRatio(opt.pixelRatio ?? Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = nightSky();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.05, 300);
  camera.position.set(0, 3.2, 13);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.target.set(0, 1.4, 0);
  controls.minDistance = 0.5; controls.maxDistance = 40;
  controls.maxPolarAngle = Math.PI * 0.53;
  controls.autoRotate = !!opt.autoRotate; controls.autoRotateSpeed = 0.35;

  const uniforms = { uAtlas: { value: glyphAtlas() }, uScale: { value: 500 } };
  new THREE.TextureLoader().load(new URL('../img/glyph_atlas.png', import.meta.url).href, t => {
    t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
    uniforms.uAtlas.value = t;            // 한글 글꼴이 없는 기기에서도 자모가 깨지지 않게
  }, undefined, () => {});
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });

  const geo = new THREE.BufferGeometry();
  let points = null;
  function attach() {                     // 반딧불이 수가 바뀌면 배열을 새로 붙인다
    const A = (arr, n) => new THREE.BufferAttribute(arr, n).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', A(meadow.position, 3));
    geo.setAttribute('aColor', A(meadow.color, 3));
    geo.setAttribute('aSize', A(meadow.size, 1));
    geo.setAttribute('aGlyph', A(meadow.glyph, 1));
    geo.setAttribute('aKind', A(meadow.kind, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);
    if (!points) { points = new THREE.Points(geo, mat); points.frustumCulled = false; scene.add(points); }
  }
  meadow.fill(); attach();

  // 땅: 아주 어두운 원판
  const ground = new THREE.Mesh(new THREE.CircleGeometry(40, 48), new THREE.MeshBasicMaterial({ color: 0x050a08 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.01; scene.add(ground);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), meadow.p.glow, 0.55, 0.12);
  composer.addPass(bloom);

  let fitted = false;
  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    if (!fitted && !opt.capture && w / h < 0.8) {
      const k = Math.pow(0.8 / (w / h), 0.85);
      camera.position.sub(controls.target).multiplyScalar(k).add(controls.target);
    }
    fitted = true;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = w + 'px'; renderer.domElement.style.height = h + 'px';
    composer.setSize(w, h);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    uniforms.uScale.value = renderer.getDrawingBufferSize(new THREE.Vector2()).y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  }
  resize();

  let follow = -1;
  function render() {
    if (geo.attributes.position.array !== meadow.position) attach();
    for (const k of ['position', 'aColor', 'aSize', 'aGlyph', 'aKind']) { const a = geo.attributes[k]; a.needsUpdate = true; a.clearUpdateRanges?.(); }
    geo.setDrawRange(0, meadow.count);
    bloom.strength = meadow.p.glow;
    if (follow >= 0 && meadow.flies[follow]) {          // 한 마리를 따라가며 보기
      const f = meadow.flies[follow], tg = controls.target;
      const dx = (f.pos[0] - tg.x) * 0.08, dy = (f.pos[1] - tg.y) * 0.08, dz = (f.pos[2] - tg.z) * 0.08;
      tg.x += dx; tg.y += dy; tg.z += dz; camera.position.x += dx; camera.position.y += dy; camera.position.z += dz;
    }
    controls.update();
    composer.render();
  }

  return {
    renderer, scene, camera, controls, bloom, composer, resize, render, uniforms, geo, attach,
    follow(i) { follow = i; },
    zoomTo(dist, target) {
      if (target) { const d = camera.position.clone().sub(controls.target); controls.target.set(...target); camera.position.copy(controls.target).add(d); }
      const dir = camera.position.clone().sub(controls.target).normalize();
      camera.position.copy(controls.target).addScaledVector(dir, dist);
    },
  };
}
