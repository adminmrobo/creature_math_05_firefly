// 6장 실험: 쿠라모토 문턱 — 300마리, K를 바꾸면 r이 문턱 2γ에서 갑자기 오른다
import { panel, loop, C, label } from '../chapter.js';
import { clock, TAU, line } from './common.js';
import { lorentzOmegas, theoryR } from '../firefly-core.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'K', label: '끌어당기는 세기 K', min: 0, max: 3, step: 0.05, value: 0.5 },
    { key: 'g', label: '타고난 박자의 퍼짐 γ', min: 0.05, max: 1, step: 0.05, value: 0.3 },
  ] });
  const g = p.g, N = 300;
  const dws = lorentzOmegas(N, 0, 1).map(v => Math.max(-12, Math.min(12, v)));
  let th = dws.map(() => Math.random() * TAU), hist = [];
  p.st.onReset = () => { th = th.map(() => Math.random() * TAU); hist = []; };
  let o = { r: 0, psi: 0 };
  const ord = () => { let c = 0, s = 0; for (const t of th) { c += Math.cos(t); s += Math.sin(t); } c /= N; s /= N; return { r: Math.hypot(c, s), psi: Math.atan2(s, c) }; };
  loop(p, dt => {
    const K = p.val.K, gm = p.val.g;
    for (let k = 0; k < 2; k++) { o = ord(); const h = dt / 2; th = th.map((t, i) => t + h * (TAU * 0.5 + gm * dws[i] + K * o.r * Math.sin(o.psi - t))); }
    hist.push([p.st.t, o.r]); if (hist.length > 900) hist.shift();
  }, () => {
    const K = p.val.K, gm = p.val.g; o = ord();
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    clock(g, 150, 170, 110, th.map(t => ({ th: t, col: `rgba(214,255,106,${0.25 + 0.75 * Math.pow((1 + Math.cos(t)) / 2, 6)})`, r: 4 })), { arrow: { th: o.psi, len: o.r }, ticks: false });
    label(g, `r = ${o.r.toFixed(2)}`, 150, 320, C.white, 16, 'center');
    // r(t)
    const ax = 30, ay = 405, aw = 250, ah = 60;
    g.strokeStyle = C.grid; g.strokeRect(ax, ay - ah, aw, ah);
    const now = p.st.t; line(g, hist.filter(h => now - h[0] < 30).map(([t, r]) => [ax + aw - (now - t) / 30 * aw, ay - r * ah]), C.cyan, 2);
    label(g, 'r (최근 30초)', ax, ay - ah - 6, C.sub, 12);
    // 오른쪽: 이론 곡선
    const gx = 380, gy = 370, gw = 470, gh = 300, Km = 3, X = k => gx + k / Km * gw, Y = r => gy - r * gh;
    g.strokeStyle = C.grid; g.strokeRect(gx, gy - gh, gw, gh);
    const pts = []; for (let i = 0; i <= 300; i++) { const k = Km * i / 300; pts.push([X(k), Y(theoryR(k, gm))]); }
    line(g, pts, C.amber, 3);
    g.strokeStyle = 'rgba(255,122,156,.8)'; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(X(2 * gm), gy - gh); g.lineTo(X(2 * gm), gy); g.stroke(); g.setLineDash([]);
    label(g, `문턱 2γ = ${(2 * gm).toFixed(2)}`, X(2 * gm) + 6, gy - 10, C.coral, 13);
    g.fillStyle = C.white; g.beginPath(); g.arc(X(K), Y(o.r), 7, 0, TAU); g.fill();
    label(g, '주황 = 이론 √(1 − 2γ ÷ K),  흰 점 = 지금 300마리', gx, gy - gh - 12, C.text, 13);
    label(g, 'K →', gx + gw, gy + 18, C.sub, 12, 'right'); label(g, '1', gx - 14, Y(1) + 4, C.sub, 12); label(g, '0', gx - 14, gy + 4, C.sub, 12);
    const tr = theoryR(K, gm);
    p.read.textContent = `K = ${K.toFixed(2)}, 문턱 2γ = ${(2 * gm).toFixed(2)} → ${K > 2 * gm ? `이론 r = √(1 − ${(2 * gm).toFixed(2)} ÷ ${K.toFixed(2)}) = ${tr.toFixed(3)}` : '문턱 아래: 이론 r = 0'}\n지금 300마리의 r = ${o.r.toFixed(3)}  (K를 바꾼 뒤 몇 초 기다리세요)`;
  });
}
