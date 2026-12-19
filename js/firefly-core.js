// firefly-core.js — 반딧불이 엔진 (계산만 하고 그리지는 않는다)
// creature_math_05_firefly · 글 안상선 ((주)M-Robo)
//
// 이 파일 하나에 반딧불이 무리를 움직이는 수학이 모두 들어 있다.
//   1장 위상        : advance()        — 박자를 각도 θ로 센다. ω = 2π ÷ T 만큼씩 돌고, 한 바퀴(2π)마다 한 번 깜빡
//   2장 빛 곡선     : brightness()     — 밝기 = ((1 + cos θ) ÷ 2)^k. k가 클수록 짧고 또렷한 반짝
//   3장 결합        : pull()           — 이웃이 앞서면 조금 빨리, 뒤처지면 조금 늦게: K × sin(θ이웃 − θ나)
//   4장 오일러 방법 : Meadow.step()    — θ ← θ + dt × (ω + 끌림). 1/30초씩 한 걸음
//   5장 질서 지표   : order()          — 모두의 (cos θ, sin θ)를 평균 낸 화살표 길이 r (0 = 제각각, 1 = 한 박자)
//   6장 문턱        : criticalK(), theoryR() — 자연 박자가 γ만큼 퍼져 있으면 K > 2γ 부터 모이기 시작, r = √(1 − 2γ ÷ K)
//   7장 지수 감쇠   : syncTime()       — 박자 차이가 e^(−K t)로 줄어든다. 반으로 줄어드는 시간 = ln 2 ÷ K

export const TAU = Math.PI * 2;

export const DEFAULTS = {
  period: 1.0,       // 1장: 혼자일 때 한 번 깜빡이는 데 걸리는 시간(초) T  →  ω = 2π ÷ T
  sharp: 8,          // 2장: 빛 곡선의 뾰족함 k (1이면 천천히 밝아졌다 어두워짐, 8이면 '반짝')
  K: 1.2,            // 3장: 서로 끌어당기는 세기 (1초에 몇 라디안까지 당기나)
  dt: 1 / 30,        // 4장: 한 걸음 시간(초)
  spread: 0.3,       // 6장: 자연 박자(각속도)가 퍼진 정도 γ (라디안/초)
  radius: 0,         // 이웃 반경. 0이면 무리 전체를 보고(평균장), 0보다 크면 그 거리 안의 이웃만 봄
  fly: 0.35,         // 날아다니는 빠르기
  glow: 1.1,         // 빛 번짐 세기
};

// 글자 모양 번호 (amoeba 편과 같은 글자판 img/glyph_atlas.png)
// 0~9: 숫자(발광 기관 = 꽁무니 등), 10~23: 자음 ㄱ~ㅎ(몸통), 24~31: 모음 ㅏ~ㅠ(날개)
export const GLYPHS = '0123456789ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅏㅑㅓㅕㅗㅛㅜㅠ';
export const KIND = { LANTERN: 0, BODY: 1, WING: 2, GRASS: 3, STAR: 4 };

export function rng(seed) {                        // 같은 씨앗이면 늘 같은 난수 (영상 재현용)
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ── 1장. 위상: 박자를 각도로 센다 ──────────────────────────────────
// θ는 0에서 2π(한 바퀴)까지 돈다. 한 바퀴를 넘는 순간이 '깜빡'.
export const omegaOf = T => TAU / T;               // T = 1초 → ω = 6.283 라디안/초
export function wrap(a) { a %= TAU; return a < 0 ? a + TAU : a; }
export function advance(theta, omega, dt) { return theta + omega * dt; }
export function beatTime(T1, T2) { return T1 * T2 / Math.abs(T2 - T1); }   // 두 박자가 다시 만나는 데 걸리는 시간

// ── 2장. 빛 곡선: θ = 0(한 바퀴 끝)에서 가장 밝다 ─────────────────────
// (1 + cos θ) ÷ 2 는 0~1 사이를 오가고, k제곱하면 꼭대기만 남아 짧게 반짝인다.
export function brightness(theta, k = DEFAULTS.sharp) { return Math.pow((1 + Math.cos(theta)) / 2, k); }
export function flashWidth(k) {                    // 밝기가 0.5를 넘는 시간이 한 주기의 몇 분의 몇인가
  const c = 2 * Math.pow(0.5, 1 / k) - 1;
  return 2 * Math.acos(c) / TAU;
}

// ── 3장. 결합: 이웃의 박자 쪽으로 조금 당긴다 ─────────────────────────
// 이웃이 앞서 있으면(θ이웃 − θ나 > 0) sin이 양수 → 조금 빨라짐. 뒤처지면 조금 느려짐.
export function pull(thMe, thOther, K) { return K * Math.sin(thOther - thMe); }
export function lockAngle(dOmega, K) {             // 둘일 때: dφ/dt = Δω − K sin φ = 0 → φ* = asin(Δω ÷ K)
  return Math.abs(dOmega) <= K ? Math.asin(dOmega / K) : NaN;
}

// ── 5장. 질서 지표: 화살표 평균 ─────────────────────────────────────
export function order(thetas) {
  let c = 0, s = 0;
  for (const t of thetas) { c += Math.cos(t); s += Math.sin(t); }
  const n = thetas.length || 1;
  c /= n; s /= n;
  return { r: Math.hypot(c, s), psi: Math.atan2(s, c), c, s };
}

// ── 6장. 문턱: 자연 박자가 '로렌츠 모양'으로 γ만큼 퍼져 있을 때 ────────────
export const criticalK = gamma => 2 * gamma;
export const theoryR = (K, gamma) => K > 2 * gamma ? Math.sqrt(1 - 2 * gamma / K) : 0;
// 로렌츠 모양으로 고르게 퍼진 자연 박자 N개 (무작위 대신 고른 간격: 결과가 늘 같다)
export function lorentzOmegas(n, omega0, gamma) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(omega0 + gamma * Math.tan(Math.PI * ((i + 0.5) / n - 0.5)));
  return out;
}

// ── 7장. 지수 감쇠: 거의 맞았을 때 차이는 e^(−K t)로 줄어든다 ──────────────
export const halfLife = K => Math.LN2 / K;
export const syncTime = (K, from = 1, to = 0.01) => Math.log(from / to) / K;

// ── 매끄러운 노이즈 (날아다니는 길) ─────────────────────────────────
function hash(a, b = 0) {
  let h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 0x632be5ab, 0xc2b2ae35);
  h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; h = Math.imul(h, 0x297a2d39); h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}
export function noise1(x, seed = 0) {
  const i = Math.floor(x), t = x - i, s = t * t * (3 - 2 * t);
  return (hash(i, seed) * (1 - s) + hash(i + 1, seed) * s) * 2 - 1;
}

// ── 풀밭: 반딧불이 무리 ────────────────────────────────────────────
// 반딧불이 한 마리 = 꽁무니 등(숫자) + 몸통(자음) + 날개(모음) 글자 점들
const BODY = (() => {                              // 몸 좌표: +x가 머리, 단위 = 몸길이
  const pts = [];
  const add = (x, y, z, kind, glyph, size) => pts.push({ x, y, z, kind, glyph, size });
  for (let i = 0; i < 18; i++) {                   // 배 끝 발광 기관: 숫자
    const a = i * 2.39996, u = (i + 0.5) / 18, x = -0.55 + 0.25 * u;
    const rr = 0.13 * Math.sqrt(1 - Math.pow((x + 0.42) / 0.16, 2) * 0.6);
    add(x, Math.cos(a) * rr, Math.sin(a) * rr, KIND.LANTERN, i % 10, 0.9);
  }
  for (let i = 0; i < 16; i++) {                   // 가슴·배 앞쪽: 자음
    const a = i * 2.39996, u = (i + 0.5) / 16, x = -0.28 + 0.5 * u;
    const rr = 0.11 * (1 - Math.abs(x - 0.0) * 0.9);
    add(x, Math.cos(a) * rr, Math.sin(a) * rr, KIND.BODY, 10 + (i % 14), 0.75);
  }
  for (let i = 0; i < 4; i++) add(0.3 + i * 0.03, 0.02, (i - 1.5) * 0.04, KIND.BODY, 17 + i, 0.6);   // 머리
  for (let side of [-1, 1]) for (let i = 0; i < 9; i++) {   // 날개: 모음 (펄럭임은 그릴 때 각도로)
    const u = (i % 3 + 0.5) / 3, v = (Math.floor(i / 3) + 0.5) / 3;
    add(0.15 - 0.45 * v, 0.06, side * (0.06 + 0.42 * u * (1 - 0.3 * v)), KIND.WING, 24 + (i % 8), 0.7);
  }
  return pts;
})();
export const POINTS_PER_FLY = BODY.length;

export class Meadow {
  constructor(params = {}, { count = 60, seed = 5, grass = true } = {}) {
    this.p = { ...DEFAULTS, ...params };
    this.seed = seed; this.count0 = count; this.grassOn = grass;
    this.time = 0;
    this.rebuild();
  }
  rebuild(count = this.count0) {
    this.count0 = count;
    const R = rng(this.seed);
    this.flies = [];
    const w = lorentzOmegas(count, 0, 1);          // 퍼짐 모양(γ = 1)을 저장해 두고, γ를 바꾸면 곱해서 씀
    for (let i = 0; i < count; i++) {
      const a = R() * TAU, rr = Math.sqrt(R()) * (count > 1 ? 7 : 0.01);
      this.flies.push({
        dw: Math.max(-12, Math.min(12, w[(i * 7919) % count])),   // 자연 박자 차이 (γ = 1 기준). 아주 먼 꼬리는 ±12에서 자름(어차피 무리에 못 끼는 '혼자 박자')
        theta: R() * TAU, flash: 0, b: 0,
        home: [Math.cos(a) * rr, 0.6 + R() * 2.2, Math.sin(a) * rr],
        pos: [0, 0, 0], head: 0, seed: (R() * 1e6) | 0, wing: R() * TAU,
      });
    }
    if (count === 1) this.flies[0].dw = 0;
    this.flashes = 0; this.time = 0; this.hist = [];
    this.placeAll(0);
    this.allocate();
  }
  allocate() {
    const grassN = this.grassOn ? 1400 : 0, starN = this.grassOn ? 300 : 0;
    const n = this.flies.length * POINTS_PER_FLY + grassN + starN;
    this.cap = n;
    this.position = new Float32Array(n * 3); this.color = new Float32Array(n * 3);
    this.size = new Float32Array(n); this.glyph = new Float32Array(n); this.kind = new Float32Array(n);
    // 풀과 별은 한 번만 만든다
    const R = rng(this.seed + 99); let k = this.flies.length * POINTS_PER_FLY;
    for (let i = 0; i < grassN; i++, k++) {
      const a = R() * TAU, rr = Math.sqrt(R()) * 13, h = R();
      this.position.set([Math.cos(a) * rr, h * h * 0.5, Math.sin(a) * rr], k * 3);
      this.color.set([0.08, 0.2 + 0.1 * R(), 0.12], k * 3);
      this.size[k] = 2.5 + 2 * R(); this.glyph[k] = R() < 0.5 ? 16 : 1; this.kind[k] = KIND.GRASS;
    }
    for (let i = 0; i < starN; i++, k++) {
      const a = R() * TAU, el = 0.15 + R() * 1.2, d = 60;
      this.position.set([Math.cos(a) * Math.cos(el) * d, Math.sin(el) * d, Math.sin(a) * Math.cos(el) * d], k * 3);
      const c = 0.6 + 0.4 * R(); this.color.set([c, c, 1], k * 3);
      this.size[k] = 6 + 8 * R(); this.glyph[k] = (R() * 10) | 0; this.kind[k] = KIND.STAR;
    }
    this.count = n;
  }
  omega(f) { return omegaOf(this.p.period) + this.p.spread * f.dw; }
  placeAll(t) {
    const sp = this.p.fly;
    for (const f of this.flies) {
      const s = f.seed, k = t * 0.18 * sp;
      const x = f.home[0] + 2.2 * noise1(k + 1.3, s), y = f.home[1] + 0.6 * noise1(k * 1.4 + 7.1, s + 1), z = f.home[2] + 2.2 * noise1(k + 4.7, s + 2);
      const dx = x - f.pos[0], dz = z - f.pos[2];
      if (dx * dx + dz * dz > 1e-8) f.head = Math.atan2(dz, dx);
      f.pos[0] = x; f.pos[1] = Math.max(0.25, y); f.pos[2] = z;
    }
  }
  // ── 4장. 오일러 방법: 지금 빠르기로 dt만큼 앞으로 ──
  step(dt = this.p.dt) {
    const { K, radius, sharp } = this.p, F = this.flies, n = F.length;
    const vel = new Float64Array(n);
    if (radius <= 0) {                             // 평균장: Σ sin(θj − θi) ÷ N = r sin(ψ − θi)
      const o = order(F.map(f => f.theta));
      for (let i = 0; i < n; i++) vel[i] = this.omega(F[i]) + K * o.r * Math.sin(o.psi - F[i].theta);
    } else {                                       // 이웃만: 반경 안 이웃들의 평균
      const r2 = radius * radius;
      for (let i = 0; i < n; i++) {
        let s = 0, m = 0; const a = F[i];
        for (let j = 0; j < n; j++) {
          if (i === j) continue; const b = F[j];
          const dx = a.pos[0] - b.pos[0], dy = a.pos[1] - b.pos[1], dz = a.pos[2] - b.pos[2];
          if (dx * dx + dy * dy + dz * dz < r2) { s += Math.sin(b.theta - a.theta); m++; }
        }
        vel[i] = this.omega(a) + (m ? K * s / m : 0);
      }
    }
    for (let i = 0; i < n; i++) {
      const f = F[i], before = f.theta;
      f.theta = advance(f.theta, vel[i], dt);
      if (Math.floor(f.theta / TAU) !== Math.floor(before / TAU)) { f.flash = 1; this.flashes++; }
      if (f.theta > 1e4) f.theta = wrap(f.theta);
      f.b = brightness(f.theta, sharp);
      f.wing += dt * 22;
    }
    this.time += dt;
    this.placeAll(this.time);
    const o = order(F.map(f => f.theta));
    this.r = o.r; this.psi = o.psi;
    if (!this.hist.length || this.time - this.hist[this.hist.length - 1][0] >= 0.1) {
      this.hist.push([this.time, o.r]); if (this.hist.length > 900) this.hist.shift();
    }
    this.fill();
  }
  // 그리기용 점 배열 채우기
  fill(scale = 0.32) {
    let k = 0;
    for (const f of this.flies) {
      const ch = Math.cos(f.head), sh = Math.sin(f.head), flap = Math.sin(f.wing) * 0.9;
      const lit = f.b;
      for (const q of BODY) {
        let x = q.x, y = q.y, z = q.z;
        if (q.kind === KIND.WING) { const a = flap * Math.sign(z); const yy = y + Math.abs(z) * Math.sin(a); z = z * Math.cos(a); y = yy; }
        const wx = (x * ch - z * sh) * scale, wz = (x * sh + z * ch) * scale;
        this.position[k * 3] = f.pos[0] + wx; this.position[k * 3 + 1] = f.pos[1] + y * scale; this.position[k * 3 + 2] = f.pos[2] + wz;
        if (q.kind === KIND.LANTERN) { const e = 0.1 + 1.7 * lit; this.color[k * 3] = 0.72 * e; this.color[k * 3 + 1] = 1.0 * e; this.color[k * 3 + 2] = 0.25 * e; this.size[k] = q.size * (1 + 0.8 * lit); }
        else if (q.kind === KIND.BODY) { const e = 0.6 + 0.6 * lit; this.color[k * 3] = 0.55 * e; this.color[k * 3 + 1] = 0.42 * e; this.color[k * 3 + 2] = 0.36 * e; this.size[k] = q.size; }
        else { const e = 0.5 + 0.6 * lit; this.color[k * 3] = 0.6 * e; this.color[k * 3 + 1] = 0.7 * e; this.color[k * 3 + 2] = 0.85 * e; this.size[k] = q.size; }
        this.glyph[k] = q.glyph; this.kind[k] = q.kind;
        k++;
      }
    }
  }
}
