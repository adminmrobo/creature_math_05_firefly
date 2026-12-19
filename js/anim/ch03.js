// 3장 실험: 두 반딧불이의 결합 — φ의 빠르기 = Δω − K sin φ
import { panel, loop, C, label } from '../chapter.js';
import { clock, firefly, TAU, line } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'dw', label: '타고난 차이 Δω', min: 0, max: 1, step: 0.01, value: 0.3 },
    { key: 'K', label: '끌어당기는 세기 K', min: 0, max: 1.5, step: 0.01, value: 0.6 },
  ], toggles: [{ key: 'neg', label: '부호 거꾸로 (AI가 자주 하는 실수)', value: false }] });
  const g = p.g; let th = [0, 2.5], hist = [];
  p.st.onReset = () => { th = [0, 2.5]; hist = []; };
  const W0 = TAU * 0.5;      // 화면에서 보기 좋게 주기 2초로 돌림
  loop(p, dt => {
    const K = p.val.neg ? -p.val.K : p.val.K, dw = p.val.dw;
    const v1 = W0 - dw / 2 + (K / 2) * Math.sin(th[1] - th[0]), v2 = W0 + dw / 2 + (K / 2) * Math.sin(th[0] - th[1]);
    th[0] += v1 * dt; th[1] += v2 * dt;
    hist.push([p.st.t, th[1] - th[0]]); if (hist.length > 600) hist.shift();
  }, () => {
    const K = p.val.K, dw = p.val.dw;
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    clock(g, 170, 180, 110, [{ th: th[0] % TAU, col: C.amber, r: 10 }, { th: th[1] % TAU, col: '#d6ff6a', r: 10 }]);
    firefly(g, 90, 360, Math.pow((1 + Math.cos(th[0])) / 2, 8), 0.8); firefly(g, 250, 360, Math.pow((1 + Math.cos(th[1])) / 2, 8), 0.8);
    let phi = (th[1] - th[0]) % TAU; if (phi > Math.PI) phi -= TAU; if (phi < -Math.PI) phi += TAU;
    label(g, `차이 φ = ${(phi * 180 / Math.PI).toFixed(1)}도`, 170, 186, C.text, 15, 'center');
    // 오른쪽: φ(t)
    const gx = 400, gy = 380, gw = 450, gh = 300, Yp = v => gy - gh / 2 - v / Math.PI * gh / 2;
    g.strokeStyle = C.grid; g.strokeRect(gx, gy - gh, gw, gh);
    g.beginPath(); g.moveTo(gx, Yp(0)); g.lineTo(gx + gw, Yp(0)); g.stroke();
    const star = Math.abs(dw) <= K && !p.val.neg ? Math.asin(dw / K) : NaN;
    if (!isNaN(star)) { g.setLineDash([5, 5]); g.strokeStyle = 'rgba(214,255,106,.7)'; g.beginPath(); g.moveTo(gx, Yp(star)); g.lineTo(gx + gw, Yp(star)); g.stroke(); g.setLineDash([]); label(g, `φ* = ${star.toFixed(3)}`, gx + gw - 6, Yp(star) - 8, '#d6ff6a', 13, 'right'); }
    const now = p.st.t, pts = [];
    let prev = null;
    for (const [t, v] of hist) { let w = v % TAU; if (w > Math.PI) w -= TAU; if (w < -Math.PI) w += TAU; const x = gx + gw - (now - t) / 20 * gw; if (x < gx) continue; if (prev !== null && Math.abs(w - prev) > 3) { line(g, pts.splice(0), C.cyan, 2); } pts.push([x, Yp(w)]); prev = w; }
    line(g, pts, C.cyan, 2);
    label(g, '차이 φ (최근 20초, 위 π · 아래 −π)', gx, gy - gh - 10, C.sub, 13);
    const msg = p.val.neg ? '서로 밀어냄 → 반 바퀴(π) 엇박' : isNaN(star) ? `Δω ${dw.toFixed(2)} > K ${K.toFixed(2)} → 못 맞춤, 차이가 계속 돎` : `맞춰짐: φ* = asin(${dw.toFixed(2)} ÷ ${K.toFixed(2)}) = ${star.toFixed(4)} = ${(star * 180 / Math.PI).toFixed(1)}도`;
    p.read.textContent = `${msg}\n지금 차이 φ = ${phi.toFixed(3)} 라디안`;
  });
}
