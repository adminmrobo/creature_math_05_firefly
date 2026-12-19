// 7장 실험: 지수 감쇠 — 박자가 같은 무리의 흩어진 정도가 e^(−K t)로 줄어든다
import { panel, loop, C, label } from '../chapter.js';
import { clock, TAU, line } from './common.js';
export function mount(root) {
  const p = panel(root, { w: 880, h: 420, sliders: [
    { key: 'K', label: '끌어당기는 세기 K', min: 0.2, max: 3, step: 0.05, value: 1.2 },
  ], toggles: [{ key: 'log', label: '로그 눈금 (1, 1/2, 1/4… 같은 간격)', value: false }] });
  const g = p.g, N = 60;
  let th, hist, s0;
  const start = () => { th = Array.from({ length: N }, (_, i) => (i / (N - 1) - 0.5) * 1.6); hist = []; p.st.t = 0; s0 = spread(); };
  const spread = () => { let c = 0, s = 0; for (const t of th) { c += Math.cos(t); s += Math.sin(t); } const psi = Math.atan2(s, c); let v = 0; for (const t of th) { let d = t - psi; d = Math.atan2(Math.sin(d), Math.cos(d)); v += d * d; } return Math.sqrt(v / N); };
  start(); p.st.onReset = start;
  loop(p, dt => {
    if (p.st.t > 8) start();
    let c = 0, s = 0; for (const t of th) { c += Math.cos(t); s += Math.sin(t); } c /= N; s /= N;
    const r = Math.hypot(c, s), psi = Math.atan2(s, c), K = p.val.K;
    th = th.map(t => t + dt * (TAU * 0.5 + K * r * Math.sin(psi - t)));
    hist.push([p.st.t, spread()]);
  }, () => {
    const K = p.val.K, lg = p.val.log, cur = spread();
    g.fillStyle = C.bg; g.fillRect(0, 0, 880, 420);
    let c = 0, s = 0; for (const t of th) { c += Math.cos(t); s += Math.sin(t); }
    clock(g, 150, 190, 110, th.map(t => ({ th: t, col: `rgba(214,255,106,${0.3 + 0.7 * Math.pow((1 + Math.cos(t)) / 2, 6)})`, r: 5 })), { arrow: { th: Math.atan2(s, c), len: Math.hypot(c, s) / N }, ticks: false });
    const gx = 360, gy = 370, gw = 490, gh = 300, Tm = 8, X = t => gx + t / Tm * gw;
    const Y = v => lg ? gy - (Math.log2(Math.max(v, 1e-4) / s0) / 10 + 1) * gh : gy - v / s0 * gh;
    g.strokeStyle = C.grid; g.strokeRect(gx, gy - gh, gw, gh);
    if (lg) for (let j = 0; j <= 10; j += 2) { const y = gy - (1 - j / 10) * gh; g.beginPath(); g.moveTo(gx, y); g.lineTo(gx + gw, y); g.stroke(); label(g, j ? `1/${2 ** j}` : '1', gx - 6, y + 4, C.sub, 11, 'right'); }
    const th2 = []; for (let i = 0; i <= 200; i++) { const t = Tm * i / 200; th2.push([X(t), Y(s0 * Math.exp(-K * t))]); }
    line(g, th2, C.amber, 2, [6, 5]);
    line(g, hist.map(([t, v]) => [X(t), Y(v)]), C.cyan, 3);
    const half = Math.LN2 / K, t100 = Math.log(100) / K;
    g.strokeStyle = 'rgba(255,122,156,.7)'; g.beginPath(); g.moveTo(X(t100), gy - gh); g.lineTo(X(t100), gy); g.stroke();
    label(g, `1/100: ${t100.toFixed(2)}초`, X(t100) + 6, gy - gh + 18, C.coral, 13);
    for (let s2 = 0; s2 <= Tm; s2 += 2) label(g, s2 + '초', X(s2), gy + 18, C.sub, 12, 'center');
    label(g, '파랑 = 흩어진 정도,  주황 점선 = e^(−K t)', gx, gy - gh - 12, C.text, 13);
    p.read.textContent = `반으로 줄어드는 시간 = ln 2 ÷ ${K.toFixed(2)} = ${half.toFixed(3)}초,  1/100까지 = ln 100 ÷ ${K.toFixed(2)} = ${t100.toFixed(2)}초\n지금 흩어진 정도 ${cur.toFixed(4)} 라디안 (처음의 ${(cur / s0 * 100).toFixed(1)}%) · ${p.st.t.toFixed(1)}초`;
  });
}
